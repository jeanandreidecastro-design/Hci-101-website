const rides=[
 {name:"Sky Wheel",category:"Family",detail:"Family · Min. height 90 cm",wait:15,icon:"✥"},
 {name:"Drop Tower",category:"Thrill",detail:"Thrill · Min. height 120 cm",wait:30,icon:"♜"},
 {name:"Bumper Cars",category:"Family",detail:"Family · Min. height 100 cm",wait:10,icon:"✧"},
 {name:"Carousel",category:"Kids",detail:"Kids · All ages",wait:5,icon:"✿"},
 {name:"Rocket Coaster",category:"Thrill",detail:"Thrill · Min. height 130 cm",wait:25,icon:"✦"},
 {name:"Mini Train",category:"Kids",detail:"Kids · All ages",wait:8,icon:"🚂"}
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let user=JSON.parse(localStorage.getItem("skywheelUser")||"null");
let activeFilter="All";
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function showAuth(which){$("#loginPanel").classList.toggle("hidden",which!=="login");$("#registerPanel").classList.toggle("hidden",which!=="register")}
function showApp(){if(!user)return;$("#authView").classList.add("hidden");$("#appView").classList.remove("hidden");updateUserUI();renderRides();renderPopular();navigate("home")}
function updateUserUI(){const name=user.name||"Park Guest",email=user.email||"",initial=name.trim().charAt(0).toUpperCase()||"J";["sideAvatar","topAvatar","profileAvatar"].forEach(id=>$("#"+id).textContent=initial);$("#sideName").textContent=name;$("#sideEmail").textContent=email;$("#welcomeName").textContent=name.split(" ")[0].toUpperCase();$("#ticketName").textContent=name.toUpperCase();$("#ticketType").textContent=user.pass||"Regular Day Pass";$("#ticketNumber").textContent=user.passNo||"OP-"+String(Math.floor(100000+Math.random()*899999));user.passNo=$("#ticketNumber").textContent;$("#profileName").textContent=name;$("#profileEmail").textContent=email;$("#profilePassType").textContent=user.pass||"Regular Day Pass";localStorage.setItem("skywheelUser",JSON.stringify(user))}
function navigate(page){$$(".page").forEach(p=>p.classList.remove("active"));$("#"+page+"Page").classList.add("active");$$("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const titles={home:"Welcome to the park",rides:"Explore rides",pass:"Your park pass",profile:"Your profile"};$("#pageHeading").textContent=titles[page]}
function rideCard(r){return `<article class="ride-card"><div class="ride-visual">${r.icon}</div><h3>${r.name}</h3><p>${r.category} · Wait: ${r.wait} min</p><span class="wait">● ${r.wait} min wait</span></article>`}
function renderPopular(){$("#popularRides").innerHTML=rides.slice(0,4).map(rideCard).join("")}
function renderRides(){const term=($("#rideSearch")?.value||"").toLowerCase();const shown=rides.filter(r=>(activeFilter==="All"||r.category===activeFilter)&&r.name.toLowerCase().includes(term));$("#rideList").innerHTML=shown.length?shown.map(r=>`<article class="ride-row"><div class="ride-visual">${r.icon}</div><div class="ride-info"><h3>${r.name}</h3><p>${r.detail}</p></div><span class="wait-pill">${r.wait} min</span></article>`).join(""):'<p class="muted">No rides found. Try another search.</p>'}
$$("[data-show]").forEach(b=>b.addEventListener("click",()=>showAuth(b.dataset.show)));
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();const email=$("#loginEmail").value.trim();const password=$("#loginPassword").value;if(user&&user.email===email&&user.password!==password){toast("That password doesn't match this demo account.");return}if(!user||user.email!==email){user={name:email.split("@")[0].replace(/[._-]/g," ").replace(/\b\w/g,c=>c.toUpperCase()),email,password,pass:"Regular Day Pass"}}else{user.password=password}localStorage.setItem("skywheelUser",JSON.stringify(user));showApp();toast("Welcome to Skywheel Park!")});
$("#registerForm").addEventListener("submit",e=>{e.preventDefault();user={name:$("#regName").value.trim(),mobile:$("#regMobile").value.trim(),email:$("#regEmail").value.trim(),birthdate:$("#regBirthdate").value,pass:$("#regPass").value,password:$("#regPassword").value,passNo:"OP-"+String(Math.floor(100000+Math.random()*899999))};localStorage.setItem("skywheelUser",JSON.stringify(user));showApp();toast("Your digital park pass is ready!")});
function logout(){user=null;localStorage.removeItem("skywheelUser");$("#appView").classList.add("hidden");$("#authView").classList.remove("hidden");showAuth("login");$("#loginForm").reset();toast("You have been logged out.")}
$("#logoutBtn").addEventListener("click",logout);$("#profileLogoutBtn").addEventListener("click",logout);
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
$("#searchRidesBtn").addEventListener("click",()=>{navigate("rides");$("#rideSearch").focus()});
$("#filterTabs").addEventListener("click",e=>{if(e.target.matches("button[data-filter]")){activeFilter=e.target.dataset.filter;$$("[data-filter]").forEach(b=>b.classList.toggle("selected",b===e.target));renderRides()}});
$("#rideSearch").addEventListener("input",renderRides);
$("#bookRidesBtn").addEventListener("click",()=>{navigate("rides");toast("Choose a ride to start planning your visit.")});
$("#buyPassBtn").addEventListener("click",()=>toast("Pass upgrades can be added at the park ticket counter."));
$("#pastTab").addEventListener("click",()=>toast("You don't have any past passes yet."));
$("#forgotBtn").addEventListener("click",()=>toast("Password reset is not connected in this demo."));
$("#notificationBtn").addEventListener("click",()=>toast("You're all caught up!"));
["personalBtn","editProfileBtn"].forEach(id=>$("#"+id).addEventListener("click",()=>toast("Profile editing is a demo feature.")));
$("#paymentBtn").addEventListener("click",()=>toast("No payment methods have been saved."));
$("#notificationSettingsBtn").addEventListener("click",()=>toast("Park notifications are enabled."));
$("#helpBtn").addEventListener("click",()=>toast("Visit the park information desk for assistance."));
if(user)showApp();else showAuth("login");
