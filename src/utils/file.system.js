import { readFileSync, writeFileSync} from 'fs'
import { join } from 'path'

function read(filename) {
  return JSON.parse(readFileSync(join(process.cwd(),"src", 'db', `${filename}.json`)))
}
function write(filename, data) {
  writeFileSync(join(process.cwd(),"src", 'db', `${filename}.json`), JSON.stringify(data, null, 4))
}

export default{
  read,
  write
}