import { PRODUCTS } from "./catalog.mjs"
const MAX_PER_PRODUCT = 10, MAX_ITEMS = 20
export const initialCart = () => ({ lines: [], message: "No selections yet." })
const exact = (value, keys) => value && typeof value==="object"&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&keys.every(k=>Object.hasOwn(value,k))
const known = id => typeof id==="string" ? PRODUCTS.find(p=>p.id===id) : undefined
const count = lines => lines.reduce((sum,line)=>sum+line.quantity,0)
const reject=(state,message)=>({...state,message})
export function reduceCart(state,action){
  if(exact(action,["type"])&&action.type==="clear")return initialCart()
  if(!exact(action,["type","id"])||!known(action.id))return reject(state,"Invalid catalog selection.")
  const existing=state.lines.find(line=>line.id===action.id)
  if(action.type==="add"){
    if((existing?.quantity??0)>=MAX_PER_PRODUCT || count(state.lines)>=MAX_ITEMS)return reject(state,"Demo limit: 10 per product and 20 items overall.")
    return {lines:existing?state.lines.map(line=>line.id===action.id?{...line,quantity:line.quantity+1}:line):[...state.lines,{id:action.id,quantity:1}],message:"Added to local selection."}
  }
  if(!existing||!["decrement","remove"].includes(action.type))return reject(state,"Invalid catalog selection.")
  return {lines:action.type==="remove"||existing.quantity===1?state.lines.filter(line=>line.id!==action.id):state.lines.map(line=>line.id===action.id?{...line,quantity:line.quantity-1}:line),message:"Local selection updated."}
}
export function cartItems(state){
  return state.lines.map(line=>({...known(line.id),quantity:line.quantity}))
}
export function subtotalCents(state){
  return state.lines.reduce((sum,line)=>sum+Math.round(known(line.id).price*100)*line.quantity,0)
}
