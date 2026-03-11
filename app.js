const cl=console.log;
const commentcontainer=document.getElementById("commentcontainer")
const commentform=document.getElementById("commentform")
const namecontrol=document.getElementById("name")
const bodycontrol=document.getElementById("body")
const emailcontrol=document.getElementById("email")
const postIdcontrol=document.getElementById("postId")
const updatebtn=document.getElementById("updatebtn")
const submitbtn=document.getElementById("submitbtn")
const spinner=document.getElementById("spinner")







let base_url=`https://jsonplaceholder.typicode.com`;
let comment_url=`${base_url}/comments`

function fetch(){
    let xhr=new XMLHttpRequest();
    xhr.open("GET", comment_url, true)
    xhr.send()
    xhr.onload=function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let commentArray=JSON.parse(xhr.response)
            cl(commentArray)
            createcard(commentArray)
        }
    }
}
fetch()

const createcard=(arr)=>{
    let result=''
    for(let i= arr.length-1; i>=0; i--){
        result+=
        `
          <div class="col-md-4 mb-3" id="${arr[i].id}">
            <div class="card h-100">
                <div class="card-header">
                    <h6>${arr[i].email}</h6>
                    <h6>${arr[i].name}</h6>

                </div>
                <div class="card-body">
                    <p>${arr[i].body}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button onclick="editbtn(this)" class="btn btn-primary">edit</button>
                    <button onclick="removebtn(this)" class="btn btn-danger">Delete</button>
                </div>
            </div>
        </div>

        `
    }
    commentcontainer.innerHTML=result
}



function onsubmitbtn(eve){
    // cl(eve)
    eve.preventDefault();
    let commentobj={
       name:namecontrol.value,
       email:emailcontrol.value,
       body:bodycontrol.value,
       postId:postIdcontrol.value
    }
    spinner.classList.remove('d-none')
    // cl(commentobj)
    let xhr=new XMLHttpRequest()
    xhr.open("POST", comment_url, true)
    xhr.send(JSON.stringify(commentobj))
    xhr.onload=function(){
        if(xhr.status >=200 && xhr.status <= 299){
            let res=JSON.parse(xhr.response)
            spinner.classList.add('d-none')
            let col=document.createElement('div')
            col.className='col-md-4';
            col.id=res.id;
            col.innerHTML=
            `
             <div class="card h-100">
                <div class="card-header">
                    <h6>${commentobj.email}</h6>
                    <h5>${commentobj.name}</h5>

                </div>
                <div class="card-body">
                    <p>${commentobj.body}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button onclick="editbtn(this)" class="btn btn-primary">edit</button>
                    <button onclick="removebtn(this)" class="btn btn-danger">Delete</button>
                </div>
            </div>

            `
            commentcontainer.prepend(col)
           
        }
    }
}



function editbtn(ele){
    // cl(ele)
    let edit_id=ele.closest('.col-md-4').id;
    // cl(edit_id)
    localStorage.setItem("edit_id", edit_id)
    let edit_url=`${base_url}/comments/${edit_id}`
    // cl(edit_url)
    let xhr=new XMLHttpRequest()
    spinner.classList.remove('d-none')
    xhr.open('GET', edit_url, true)
    xhr.send()
    xhr.onload=function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            spinner.classList.add('d-none')
            let editobj=JSON.parse(xhr.response)
            namecontrol.value=editobj.name,
            emailcontrol.value=editobj.email,
            bodycontrol.value=editobj.body,
            postIdcontrol.value=editobj.postId;
            updatebtn.classList.remove('d-none')
            submitbtn.classList.add('d-none')

        }
    }

}



function onupdatebtn(eve){
let update_id=localStorage.getItem("edit_id")
let updateurl=`${base_url}/comments/${update_id}`;
let updateobj={
    name:namecontrol.value,
    body:bodycontrol.value,
    email:emailcontrol.value,
    id:update_id
}
spinner.classList.remove('d-none')
let xhr=new XMLHttpRequest()
xhr.open('PATCH', updateurl, true)
xhr.send(JSON.stringify(updateobj))
xhr.onload=function(){
  

    if(xhr.status >=200 && xhr.status <= 299){
   spinner.classList.add('d-none')
     let col= document.getElementById(update_id)
         let h6=col.querySelector(".card-header h6")
        //  let h5=col.querySelector(".card-header h5")

         let p=col.querySelector(".card-body p")
           
      h6.innerText=updateobj.email,
    //   h5.innerText=updateobj.name,
      p.innerText=updateobj.body,
      updatebtn.classList.add('d-none')
      submitbtn.classList.remove('d-none')

           
    }
}


}







function removebtn(ele){
    cl(ele)
let remove_id=ele.closest(".col-md-4").id;
cl(remove_id)
let remove_url=`${base_url}/comments/${remove_id}`;
let xhr=new XMLHttpRequest()
xhr.open("DELETE", remove_url, true)
xhr.send()
xhr.onload=function(){
    if(xhr.status >= 200 && xhr.status <=299){
       
        Swal.fire({
  title: "Are you sure Delete this product?",
  showCancelButton: true,
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
     ele.closest('.col-md-4').remove()
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
    }
}

}







































updatebtn.addEventListener("click", onupdatebtn)

commentform.addEventListener("submit", onsubmitbtn)