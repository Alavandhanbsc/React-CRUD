import { useState } from "react"
import styles from "./Form.module.css"
import { v4 as uuidv4 } from 'uuid';

function Form (){

    const [userinfo,setUserinfo] = useState({uname :"",age : "",id:""})
    const [userdetails,setUserdetails] = useState([])
    const [button,setButton] = useState("add")
    const [editid , setEditid]=useState(null)

    const handleonchange = (e)=>{
        const {name , value} = e.target
        setUserinfo(curruserinfo=>({...curruserinfo,[name]:value}))
    }

    const handleonclick = (e)=>{
        e.preventDefault()
        
        //handle update 
        if(editid){
            setUserdetails(prev=>prev.map(user=>user.id===editid?{...userinfo,id:editid}:user))
            setButton("Add")
            setEditid(null)
            setUserinfo({uname:"",age:""})
        }else{
            //handle add user
            if(userinfo.uname==="" || userinfo.age===""){
                alert("please fill")
            }else{
                const ids = uuidv4()
        const newuser = {...userinfo,id:ids}
        setUserdetails(prev=>([...prev,newuser]))
        setUserinfo({uname:"",age:""})
        }
            }
    }

    const handledeleteclick = (id)=>{
        setUserdetails(curr=>{
            return curr.filter((user)=>{
                return user.id !==id
            })
        })
    }

    const handleupdateclick = (d)=>{
        setUserinfo({uname:d.uname,age:d.age,id:d.id})
        setEditid(d.id)
        setButton("update")
    }
    

    return(
        <>

        <form className={styles.form}>
            <p style={{textAlign:"center",fontSize:"25px"}}>User Form</p>
            <input type="text" placeholder="Enter Your Name" name="uname" value={userinfo.uname} onChange={handleonchange} /> <br />
            <input type="number" placeholder="Your Age" name="age" value={userinfo.age} onChange={handleonchange} /> <br />
            <button onClick={handleonclick}>{button}</button>
        </form>

        {userdetails.length!==0?(
            <>
            <div className={styles.detailsdiv}>
            <h2 style={{textAlign:"center"}}>User Table</h2>
            <table>
                <tr>
                    <th>Id </th><th>Name</th> <th>Age</th> <th>Actions</th>
                </tr>
                {userdetails.map((details,index)=>{
                    return(
                        <>
                        <tr key={index}>
                            <td>{details.id}</td><td >{details.uname}</td> <td>{details.age}</td> <td> <button onClick={()=>{handleupdateclick(details)}} >Update</button> <button onClick={()=>{handledeleteclick(details.id)}}>Delete</button></td>
                        </tr>
                        </>
                    )
                })}
            </table>
        </div>
            </>
        ):(
            <h2 style={{textAlign:"center",fontFamily:"cursive",color:"grey",marginTop:"50px"}}>No Data...!</h2>
        )}
        
        </>
    )
}
export default Form