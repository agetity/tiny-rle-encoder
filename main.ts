f=require('fs')
e=process.env
a=e.MAKEFUN_INPUT_DIR||'/input'
b=e.MAKEFUN_OUTPUT_DIR||'/output'
i=''+f.readdirSync(a)
s=''+f.readFileSync(a+'/'+i)
f.writeFileSync(b+'/'+i.slice(0,-2)+'out',s.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
