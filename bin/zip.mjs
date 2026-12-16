// Minimal zero-dependency ZIP writer (Deflate + CRC32, UNIX mode bits preserved).
// Produces standard PKZIP 2.0 archives compatible with .skill and .plugin bundles.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
	let c = i;
	for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
	CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
	let c = 0xffffffff;
	for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
}

function dosDateTime(date = new Date()) {
	const year = Math.max(1980, date.getFullYear());
	const dosTime = ((date.getHours() & 0x1f) << 11) | ((date.getMinutes() & 0x3f) << 5) | ((date.getSeconds() >> 1) & 0x1f);
	const dosDate = (((year - 1980) & 0x7f) << 9) | (((date.getMonth() + 1) & 0x0f) << 5) | (date.getDate() & 0x1f);
	return { dosTime, dosDate };
}

/**
 * Create a ZIP buffer from entries: [{ name: 'dir/file.txt', data: Buffer|string, mode?: 0o644 }]
 */
export function buildZip(entries) {
	const { dosTime, dosDate } = dosDateTime(new Date());
	const localParts = [];
	const centralParts = [];
	let offset = 0;

	const sorted = [...entries].sort((a, b) => a.name.localeCompare(b.name));

	for (const entry of sorted) {
		const name = entry.name.split(path.sep).join('/').replace(/^\/+/, '');
		const nameBuf = Buffer.from(name, 'utf8');
		const raw = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
		const crc = crc32(raw);
		const deflated = zlib.deflateRawSync(raw);
		const useDeflate = deflated.length < raw.length;
		const payload = useDeflate ? deflated : raw;
		const method = useDeflate ? 8 : 0;
		const mode = entry.mode ?? (name.endsWith('.sh') ? 0o755 : 0o644);
		const extAttr = (((0o100000 | mode) << 16) >>> 0);

		const local = Buffer.alloc(30);
		local.writeUInt32LE(0x04034b50, 0); // local file header signature
		local.writeUInt16LE(20, 4); // version needed to extract
		local.writeUInt16LE(0x0800, 6); // UTF-8 flag
		local.writeUInt16LE(method, 8);
		local.writeUInt16LE(dosTime, 10);
		local.writeUInt16LE(dosDate, 12);
		local.writeUInt32LE(crc, 14);
		local.writeUInt32LE(payload.length, 18);
		local.writeUInt32LE(raw.length, 22);
		local.writeUInt16LE(nameBuf.length, 26);
		local.writeUInt16LE(0, 28); // extra length
		localParts.push(local, nameBuf, payload);

		const central = Buffer.alloc(46);
		central.writeUInt32LE(0x02014b50, 0); // central file header signature
		central.writeUInt16LE((3 << 8) | 20, 4); // version made by: UNIX 2.0
		central.writeUInt16LE(20, 6); // version needed
		central.writeUInt16LE(0x0800, 8); // UTF-8 flag
		central.writeUInt16LE(method, 10);
		central.writeUInt16LE(dosTime, 12);
		central.writeUInt16LE(dosDate, 14);
		central.writeUInt32LE(crc, 16);
		central.writeUInt32LE(payload.length, 20);
		central.writeUInt32LE(raw.length, 24);
		central.writeUInt16LE(nameBuf.length, 28);
		central.writeUInt16LE(0, 30); // extra length
		central.writeUInt16LE(0, 32); // comment length
		central.writeUInt16LE(0, 34); // disk number
		central.writeUInt16LE(0, 36); // internal attrs
		central.writeUInt32LE(extAttr, 38); // external attrs (UNIX permissions)
		central.writeUInt32LE(offset, 42); // relative offset of local header
		centralParts.push(central, nameBuf);

		offset += local.length + nameBuf.length + payload.length;
	}

	const centralBuf = Buffer.concat(centralParts);
	const eocd = Buffer.alloc(22);
	eocd.writeUInt32LE(0x06054b50, 0); // end of central dir signature
	eocd.writeUInt16LE(0, 4); // disk number
	eocd.writeUInt16LE(0, 6); // start disk
	eocd.writeUInt16LE(sorted.length, 8); // entries on this disk
	eocd.writeUInt16LE(sorted.length, 10); // total entries
	eocd.writeUInt32LE(centralBuf.length, 12); // central dir size
	eocd.writeUInt32LE(offset, 16); // central dir offset
	eocd.writeUInt16LE(0, 20); // comment length

	return Buffer.concat([...localParts, centralBuf, eocd]);
}

export function writeZipFile(filePath, entries) {
	fs.mkdirSync(path.dirname(filePath), { recursive: true });
	fs.writeFileSync(filePath, buildZip(entries));
}
