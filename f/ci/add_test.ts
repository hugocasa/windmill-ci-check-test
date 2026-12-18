// test: script/f/ci/add
import { main as add } from './add'

export async function main() {
	const r = await add(1, 2)
	if (r !== 3) throw new Error('expected 3, got ' + r)
	return 'ok'
}
