#!/usr/bin/env node
import {review} from './review.js'
try{
  if(process.argv.length!==2 || process.stdin.isTTY) throw Error()
  let total=0
  const chunks=[]
  for await(const chunk of process.stdin){
    total+=chunk.length
    if(total>1048576) throw Error()
    chunks.push(chunk)
  }
  const result=review(JSON.parse(Buffer.concat(chunks).toString('utf8')))
  process.stdout.write(JSON.stringify(result,null,2)+'\n')
}catch{
  process.stderr.write('Rejected. Pipe one valid case on stdin, up to 1 MiB. See docs/input.md.\n')
  process.exitCode=2
}
