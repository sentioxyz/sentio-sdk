import { describe, test } from 'node:test'
import assert from 'assert'
import path from 'path'
import * as fs from 'fs'
import * as url from 'url'
import { codegen } from '../codegen/index.js'

const __dirname = url.fileURLToPath(new URL('.', import.meta.url))

describe('Test EVM codegen', () => {
  test('code gen for evm', async () => {
    if (process.env.CI) {
      return
    }

    // const codeGenFolder = fs.mkdtempSync(path.join(os.tmpdir(), 'codegen_test'))
    const codeGenFolder = path.resolve(__dirname, 'types/eth')

    console.log('source code generated to ' + codeGenFolder)

    await codegen(path.resolve(__dirname, 'abis/eth'), codeGenFolder, [])
    assert(fs.existsSync(codeGenFolder))
    assert.equal(fs.readdirSync(codeGenFolder).length, 8)
  })

  // after(() => {
  //   if (fs.existsSync(codeGenFolder)) {
  //     fs.rmSync(codeGenFolder, { recursive: true, force: true })
  //   }
  // })
})
