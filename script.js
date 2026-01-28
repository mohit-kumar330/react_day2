const element = React.createElement('h1', {id:"first",className:"rahul", style:{background:'blue',fontSize:'30px'}}, "hello mohit");

const element2 = React.createElement('h2', {id:"second",className:"rahul", style:{background:'black',fontSize:'20px',color:'pink'}}, "hello ");
//yh use krne se phle wala gayab ho gya and html me kuch bhi likhte root ke anadr wh bhi show nhi hoga


const div1=React.createElement('div',{},[element,element2])
const Reactroot = ReactDOM.createRoot(document.getElementById('root')); 

// Reactroot.render(element);
// Reactroot.render(element2);
Reactroot.render(div1);

//jab bhi rendere krte hai toh previous children ke data gayab ho jaaate aur jispe new render lga hai wh hi sirf show hote iske liye dono ko ek hi div me rkhte hai


// jo html me code likhe hai whi show ho rha h but not of js bcz cdn is remove

//Bundler: it use to optimize and use only useful portion of code eg. vite,webpack,parcel


//npm me javascript ka code ya package saare lib ke lliye rkha hua hai it is just like a database


//           ***  major.minor.patch

/* patch=bug
   minor=new functionality add and previous me koi change nhi krte
   major=major update me new function and previous also change
   ^(carrat)=major and patch change tb accept kr skta hai
   ~=patch wale update tk le skte ho
*/

