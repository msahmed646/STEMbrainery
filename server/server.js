import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()
app.use(cors())
app.use(express.json())

const DATA = path.join(__dirname,'data')
const MSG_FILE = path.join(DATA,'messages.json')
if(!fs.existsSync(DATA)) fs.mkdirSync(DATA,{recursive:true})
if(!fs.existsSync(MSG_FILE)) fs.writeFileSync(MSG_FILE,'[]')

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'change-me'

app.post('/api/contact', (req,res)=>{
  const {name,email,subject,message} = req.body || {}
  if(!name || !email || !message) return res.status(400).json({error:'Missing fields'})
  const record = {name,email,subject,message,createdAt:Date.now()}
  const list = JSON.parse(fs.readFileSync(MSG_FILE,'utf8'))
  list.unshift(record)
  fs.writeFileSync(MSG_FILE, JSON.stringify(list,null,2))
  res.json({ok:true})
})

app.post('/api/signin', (req,res)=>{
  const {password} = req.body || {}
  if(password && password === ADMIN_SECRET){
    // ultra-simple token (in-memory); for real use JWT
    return res.json({token: ADMIN_SECRET})
  }
  res.status(401).json({error:'invalid'})
})

app.get('/api/messages',(req,res)=>{
  const token = req.headers['x-admin-secret']
  if(token !== ADMIN_SECRET) return res.status(401).json({error:'unauthorized'})
  const list = JSON.parse(fs.readFileSync(MSG_FILE,'utf8'))
  res.json(list)
})

const PORT = process.env.PORT || 5050
app.listen(PORT, ()=> console.log(`API running on http://localhost:${PORT}`))
