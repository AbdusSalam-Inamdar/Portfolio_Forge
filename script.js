//----------------------- Before Page Load -----------------------

document.addEventListener("DOMContentLoaded", async function(){


	document.getElementById("portGenrator").hidden = false;
	document.getElementById("portfolio").hidden = true;

	const params = new URLSearchParams(window.location.search);
	const name = (params.get("Name")??"").trim();
	const key = Number((params.get("Key")??"").trim());

	let  usrFound = false;
	
	if(name !== "" && key !== ""){
		const usrInfo = await DBgetUsr(name, key);

		if(usrInfo.length > 0){
			const usrPro = await DBgetPro(Number(usrInfo[0].id));

			const usrArr = [usrInfo[0].name, usrInfo[0].about, usrInfo[0].skills];

				usrFound = true;

				let proArr = [];
				let ttlPro = 0;

				if(usrPro.length > 0){

					usrPro.forEach((pro) => {
						proArr.push(pro.name, pro.description, pro.link);
						ttlPro++;
					});
				}

				load_Port(usrArr, proArr, ttlPro);

				document.getElementById("portGenrator").hidden = true;
				document.getElementById("portfolio").hidden = false;

				document.getElementById("inptUsrPin").hidden = true;

				return;
		}
	}

	if(!usrFound){
		document.getElementById("portfolio").hidden = true ;
		document.getElementById("portGenrator").hidden = false;
	}
});



//----------------------------------------------

//----------------------- Input Maker Function -----------------------
function addInput(toAppend, title, plcHldr, inptOrtxt, ReqOrNot){
	const lblPro = document.createElement("label");
	lblPro.textContent = title;
	lblPro.style.marginTop = "15px";
	lblPro.style.marginBottom = "5px";
	
	toAppend.appendChild(lblPro);
	
	let inptPro;

	if(inptOrtxt === 1){
		inptPro = document.createElement("input");

		if(ReqOrNot === true){
			inptPro.pattern = ".*\\S.*";	
			inptPro.title = "Field cannot be empty or contain only spaces";
		}
	}
	else if(inptOrtxt === 2){
		inptPro = document.createElement("Textarea");
		inptPro.rows = "4";
	}

	if(ReqOrNot === true){
		inptPro.name = title;
		inptPro.required = true;
	}

	if(inptOrtxt){
		inptPro.placeholder = plcHldr;
		inptPro.id = title + "_id";
		inptPro.className = "inptFields";
		toAppend.appendChild(inptPro);
	}
}
//----------------------------------------------

const mainTag = document.querySelector("main");

let usrProArry = [];// for both gen and open function
let allUserInfo = [];// for both gen and open function
let linkGenOrNot = false;

//----------------- Portfolio Add -----------------
const btnAddPort = document.getElementById("btn-add-Portfolio");

let portNum = 0;

btnAddPort.addEventListener("click", function(){
	const portForm = document.createElement("form");
	portForm.className = "card";
	
	const divPort_btn_h3 = document.createElement("div");
		divPort_btn_h3.style.display = "grid";
		divPort_btn_h3.style.gridTemplateColumns = "repeat(2,1fr)";
		
		const h3 = document.createElement("h3");
		portNum++;
		h3.textContent = "Portfolio " + portNum;
		divPort_btn_h3.appendChild(h3);
		
		const rmvPort = document.createElement("button");
		rmvPort.type = "button";
		rmvPort.textContent = "x";
		rmvPort.className = "rmvButtons";
		divPort_btn_h3.appendChild(rmvPort);
		
		rmvPort.addEventListener("click", function(){
			portForm.remove();
			portNum--;
			
			const allPortHeading = mainTag.querySelectorAll("section h3");
			
			for(let i = 0 ; i < allPortHeading.length ; i++){
				allPortHeading[i].textContent = "Portfolio " + (i+1);
			}
		});
		
	portForm.appendChild(divPort_btn_h3);
	
	const divUserInfo = document.createElement("div");
	divUserInfo.className = "card";
	
	addInput(divUserInfo, "Name : ", "Enter your Name.....", 1, true);
	addInput(divUserInfo, "About : ", "Enter something about yourself.....", 2, true);
	addInput(divUserInfo, "Skills : ", "Enter your skills seperated by commas.....", 1, true);
	
	portForm.appendChild(divUserInfo);

//----------------- Porject Add Button -----------------

	const btnAddPro = document.createElement("button");
	btnAddPro.type = "button";
	btnAddPro.textContent = "Add Project";
	portForm.appendChild(btnAddPro);
	
	let proNum = 0;
	btnAddPro.addEventListener("click",function(){
	
		const inptTitle = ["Name :", "Description :", "Link :"];
		const inptPlcHldr = ["Enter Project name....", "Enter Description of the Project....", "Enter the Link of the Project..."];
		
		proNum++;
		
		const artl = document.createElement("article");
		artl.className = "card";
		artl.id = "Pro_" + proNum;
		artl.style.marginTop = "5px";
		
		const divPro_btn_h3 = document.createElement("div");
		divPro_btn_h3.style.display = "grid";
		divPro_btn_h3.style.gridTemplateColumns = "repeat(2,1fr)";
		
		const h3 = document.createElement("h3");
		h3.textContent = "Project " + proNum;
		divPro_btn_h3.appendChild(h3);
		
		const rmvPro = document.createElement("button");
		rmvPro.type = "button";
		rmvPro.textContent = "x";
		rmvPro.className = "rmvButtons";
		divPro_btn_h3.appendChild(rmvPro);
		
		rmvPro.addEventListener("click", function(){
			artl.remove();
			proNum--;
			
			const allProHeading = divAllPro.querySelectorAll("article h3");
			
			for(let i = 0 ; i < allProHeading.length ; i++){
				allProHeading[i].textContent = "Project " + (i+1);
			}
		});
		
		artl.appendChild(divPro_btn_h3);

		let inptOrtxt = 1;
		
		for(let i=0; i<inptTitle.length; i++){
			if(i === 0){
				addInput(artl, inptTitle[i], inptPlcHldr[i], 1, true);
			}
			else if(i === 1){
				addInput(artl, inptTitle[i], inptPlcHldr[i], 2, true);
			}
			else{
				addInput(artl, inptTitle[i], inptPlcHldr[i], 1, false);
			}
		}
		
		divAllPro.appendChild(artl);
		artl.scrollIntoView({behavior: "smooth"});
	});
	
	const divAllPro = document.createElement("article");
	divAllPro.className = "div-all-projects";
	portForm.appendChild(divAllPro);
	
	
	const btnOpenPort = document.createElement("button");
	btnOpenPort.type = "submit";
	btnOpenPort.id = "lnkPort";
	btnOpenPort.textContent = "Open Portfolio";
	portForm.appendChild(btnOpenPort);
	
//------------------- Open Portfolio --------------
	
	portForm.addEventListener("submit", function(e){

		e.preventDefault();
		
		usrProArry = allUserInfo = [];
		linkGenOrNot = false;
		
		
		const inptusrPin = document.getElementById("inptUsrPin");
		inptusrPin.hidden = false;
		inptusrPin.value = "";

		const allUserFields = divUserInfo.querySelectorAll(".inptFields");
		const allProFields = divAllPro.querySelectorAll(".inptFields");
		
		allUserInfo = allUserFields; // for db in gen btn

		document.getElementById("portGenrator").hidden = true;
		document.getElementById("portfolio").hidden = false;

		let UserInfo = [];
		let UserPro = [];

		allUserFields.forEach((info) => {
			UserInfo.push(info.value);
		});

		allProFields.forEach((info) => {
			UserPro.push(info.value);
		});

		load_Port(UserInfo, UserPro, divAllPro.querySelectorAll("article").length);

		window.scrollTo(0,0);
		
		
	});
//----------------------------------

	if(document.getElementById("btnGenLink")){
		document.getElementById("btnGenLink").remove();
	}
	
	const div_bck_gen = document.getElementById("div_bck_gen");

	const DivPin = document.getElementById("DivPin");
	div_bck_gen.appendChild(DivPin);

	const btnGenLink = document.createElement("button");
		btnGenLink.id = "btnGenLink";
		btnGenLink.textContent = "Generate Link";
		btnGenLink.type = "submit";

		DivPin.appendChild(btnGenLink);
		
		
	//Genrate Link Button	
		
	DivPin.addEventListener("submit", async function (e) {

		e.preventDefault();
		
		const inptusrPin = document.getElementById("inptUsrPin");
		
		if(linkGenOrNot === true){
			alert("Link Already Genrated!");
			inptusrPin.Focus();
			return;
		}
		
		let url = new URL(window.location.href);
		url.search = "";
		url.hash = "";
		url.searchParams.set("Name", allUserInfo[0].value.trim());
		url.searchParams.set("Key", Number(inptusrPin.value));
		
		const usrId = await dbModify({
			table: "user_info",
			data: {
				name: allUserInfo[0].value,
				about: allUserInfo[1].value,
				skills: allUserInfo[2].value,
				key: Number(inptusrPin.value)
			}
		});
		
		usrProArry.forEach((row) => {
			row.user_info_id = usrId;
		});
		
		await dbModify({
			table: "user_project",
			data : usrProArry
		});
		
		inptusrPin.value = url.toString();
		
		linkGenOrNot = true;
	});
	
	mainTag.appendChild(portForm);
	portForm.scrollIntoView({behavior: "smooth"});
});

const btnGenPage = document.getElementById("btnGenPage");

btnGenPage.addEventListener("click", function(){
	document.getElementById("portGenrator").hidden = false;
	document.getElementById("portfolio").hidden = true;
});





const spaURL = "https://yjkdlifreilgtmknmzdt.supabase.co";
const spaAnonKey = "sb_publishable_vtLrTroGISNZ6nUcb3anmQ_N_txPjGf";//new anon
const db = window.supabase.createClient(spaURL, spaAnonKey);

async function dbModify(payload){
	const {table, data} = payload;
	
	try{
		const {data: result, error} = await db
		.from(table)
		.insert(data)
		.select();
		
		if(error) throw error;
		
		console.log("Success :", result);
		return result[0]?.id;
	}catch(err){
		console.error(`DB Error : ${err.message}`);
	}
	
}


async function DBgetUsr(Name, Key){
	
	const safeName = String(Name).replace(/[%_\\]/g, "\\$&");
	
	try{
		const {data: result, error} = await db
		.from("user_info")
		.select("*")
		.ilike("name", safeName)
		.eq("key", Key);
		
		if(error) throw error;
		if(!result || result.length === 0){ return [];}
		
		//console.log("Success get User : ", result);
		return result;
		
	}catch(err){
		console.error("Fail get User : ", err.message);
	}
}

async function DBgetPro(usrId){

	try{
		const {data: result, error} = await db
		.from("user_project")
		.select("*")
		.eq("user_info_id", usrId);
		
		if(error) throw error;
		if(!result || result.length === 0){ return [];}
		
		//console.log("Success get Projects : ", result);
		return result;
		
	}catch(err){
		console.error("Fail get Project : ", err.message);
	}
}

function load_Port(usrInfo, ProInfo, proNum){

console.log("Info is the following.........", usrInfo, ProInfo);

	const usrName = document.getElementById("usrName");
		const usrCopyRight = document.getElementById("usrCopyRight");
		const usrAbout = document.getElementById("usrAbout");
		const usrSkills = document.getElementById("usrSkills");
		const usrProjects = document.getElementById("usrProjects");
	
		usrName.textContent = usrInfo[0];
		usrCopyRight.textContent = "© " + usrInfo[0];
		usrAbout.textContent = usrInfo[1];

		
		
		usrSkills.innerHTML = "";
		const allSkills = usrInfo[2].split(",").map(skill => skill.trim());

		for(let i = 0 ; i < allSkills.length ; i++){
			const li = document.createElement("li");
			li.textContent = allSkills[i];
			usrSkills.appendChild(li);
		}
		
		if(proNum === 0 ){ return; }

		usrProjects.innerHTML = "";
		let ProIndex = 0;
		for(let i = 0 ; i < proNum ; i++){
			const article = document.createElement("article");
			const h3 = document.createElement("h3");
			const p = document.createElement("p");
			const a = document.createElement("a");

			article.className = "card";
			
			const usrproName = ProInfo[ProIndex];
			ProIndex++;
			const usrproDesc = ProInfo[ProIndex];
			ProIndex++;
			const usrprolink = ProInfo[ProIndex];
			ProIndex++;
			
			h3.textContent = usrproName;
			p.textContent = usrproDesc;
			a.textContent = "Check Project";
			a.href = usrprolink;
			
			usrProArry.push({
				name: usrproName,
				description: usrproDesc,
				link: usrprolink
			});

			article.appendChild(h3);
			article.appendChild(p);
			article.appendChild(a);

			usrProjects.appendChild(article);
		}
}