import { useState, useEffect } from "react";
import API from "../services/api";

function CommentBox({ postId }) {

const [comment,setComment] = useState("")
const [comments,setComments] = useState([])

const [warning,setWarning] = useState(false)
const [abusiveWords,setAbusiveWords] = useState([])

const [strikePopup,setStrikePopup] = useState(false)
const [blockPopup,setBlockPopup] = useState(false)

const [strikeCount,setStrikeCount] = useState(0)

const user_id = localStorage.getItem("user_id")


// ----------------------
// FETCH COMMENTS
// ----------------------

const fetchComments = async()=>{

const res = await API.get(`/posts/${postId}/comments`)
setComments(res.data)

}

useEffect(()=>{

fetchComments()

},[])


// ----------------------
// DETECT ABUSIVE WORD
// ----------------------

const checkAbuse = async(text)=>{

try{

const res = await API.post("/detect_abuse",{comment:text})

if(res.data.abusive){

setWarning(true)
setAbusiveWords(res.data.words)

}else{

setWarning(false)
setAbusiveWords([])

}

}catch(err){
console.log(err)
}

}


// ----------------------
// HIGHLIGHT WORDS
// ----------------------

const highlightComment = ()=>{

let highlighted = comment

abusiveWords.forEach(word=>{

const regex = new RegExp(`(${word})`,"gi")

highlighted = highlighted.replace(
regex,
`<span class="abusive-word">$1</span>`
)

})

return highlighted

}


// ----------------------
// STRIKE MESSAGE
// ----------------------

const getStrikeMessage = ()=>{

if(strikeCount === 1){

return "⚠ You currently have 1 strike on your account. Two more violations may result in account restriction."

}

if(strikeCount === 2){

return "⚠ You currently have 2 strikes on your account. One more violation may result in account restriction."

}

return ""

}


// ----------------------
// POST COMMENT
// ----------------------

const handleSubmit = async()=>{

if(!user_id) return alert("Login first")

if(!comment.trim()) return

try{

const res = await API.post(`/add_comment`,{
    post_id: postId,
    user_id: user_id,
    comment: comment
})


if(res.data.abusive){

setStrikeCount(res.data.strike)

if(res.data.strike < 3){

setStrikePopup(true)

}else{

setBlockPopup(true)

setTimeout(()=>{

localStorage.clear()
window.location.href="/login"

},8000)

}

return
}


if(res.data.blocked){

setBlockPopup(true)

setTimeout(()=>{

localStorage.clear()
window.location.href="/login"

},8000)

return
}


setComment("")
setWarning(false)
setAbusiveWords([])

fetchComments()

}catch(err){

console.log(err)

}

}



return(

<div className="comment-box">


{/* COMMENTS LIST */}

{comments.map(c=>(

<div key={c.id} className="single-comment">

<img
src={
c.profile_image
? `http://localhost:5000${c.profile_image}`
: "https://i.pravatar.cc/40"
}
className="avatar"
/>

<div>

<strong>{c.user_name}</strong>

<p>{c.comment}</p>

<small>
{new Date(c.created_at).toLocaleString()}
</small>

</div>

</div>

))}



{/* COMMENT INPUT */}

<div className="comment-input">

<input
value={comment}
onChange={(e)=>{

setComment(e.target.value)
checkAbuse(e.target.value)

}}
placeholder="Write comment..."
/>

<button onClick={handleSubmit}>
Post
</button>

</div>



{/* HIGHLIGHT PREVIEW */}

{abusiveWords.length > 0 && (

<div
className="comment-preview"
dangerouslySetInnerHTML={{__html:highlightComment()}}
></div>

)}



{/* WARNING MESSAGE */}

{warning && (

<div className="abuse-warning">

<p>

<b>⚠ Warning: Abusive Language Detected </b>

<br/>

Your comment contains words that violate ❌ our community guidelines. Please review and modify your comment before posting to avoid further action.

<br/><br/>

<b>Detected word :</b> {abusiveWords.join(", ")}

</p>

</div>

)}



{/* STRIKE POPUP */}

{strikePopup && (

<div className="popup-overlay">

<div className="warning-popup">

<div className="warning-icon">⚠</div>

<h2>Account Warning</h2>

<p>{getStrikeMessage()}</p>

<div className="strike-indicator">

<span className={strikeCount >= 1 ? "active-strike":""}></span>
<span className={strikeCount >= 2 ? "active-strike":""}></span>
<span></span>

</div>

<button
className="popup-btn"
onClick={()=>setStrikePopup(false)}
>
I Understand
</button>

</div>

</div>

)}



{/* BLOCK POPUP */}

{blockPopup && (

<div className="popup-overlay">

<div className="block-popup">
<div className="block-icon">❌🚫</div>
<h1>Account Action Required</h1>

<p>

You have repeatedly posted **abusive content**.
Continuing such behaviour has resulted in **account restriction**.

</p>

<div className="block-warning">

<h3>Strike limit reached 🚫</h3>

<p>

A warning email has been sent to your registered email address.

</p>

</div>

<p className="logout-text">

You will be logged out shortly. Please review community guidelines.

</p>

</div>

</div>

)}

</div>

)

}

export default CommentBox