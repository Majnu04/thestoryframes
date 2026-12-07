import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

dotenv.config()
const app = express()
app.use(cors()); app.use(express.json())

mongoose.connect(process.env.MONGODB_URI || '').catch(() => console.log('MongoDB not configured — demo API mode'))
const bookingSchema = new mongoose.Schema({ name:String, email:String, phone:String, service:String, date:String, message:String, status:{type:String,default:'new'} }, {timestamps:true})
const enquirySchema = new mongoose.Schema({ name:String, email:String, phone:String, message:String, status:{type:String,default:'new'} }, {timestamps:true})
const contentSchema = new mongoose.Schema({ key:String, value:mongoose.Schema.Types.Mixed })
const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema)
const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema)
const Content = mongoose.models.Content || mongoose.model('Content', contentSchema)

app.get('/api/health', (_,res)=>res.json({ok:true}))
app.post('/api/bookings', async (req,res)=>{ try { if(mongoose.connection.readyState===1) await Booking.create(req.body); res.status(201).json({ok:true}) } catch(e){ res.status(500).json({error:'Could not save booking'}) } })
app.post('/api/enquiries', async (req,res)=>{ try { if(mongoose.connection.readyState===1) await Enquiry.create(req.body); res.status(201).json({ok:true}) } catch(e){ res.status(500).json({error:'Could not save enquiry'}) } })
app.post('/api/auth/login',(req,res)=>{ const {email,password}=req.body; if(email==='studio@thestoryframes.com' && password==='tsfadmin') return res.json({token:jwt.sign({role:'admin'},process.env.JWT_SECRET||'development-secret',{expiresIn:'1d'})}); res.status(401).json({error:'Invalid credentials'}) })
app.get('/api/content',async(_,res)=>res.json(mongoose.connection.readyState===1 ? await Content.find() : []))

const port=process.env.PORT||5000
app.listen(port,()=>console.log(`TSF API listening on ${port}`))
