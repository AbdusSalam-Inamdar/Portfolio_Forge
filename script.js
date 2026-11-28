//----------------------- Before Page Load -----------------------
document.addEventListener("DOMContentLoaded", function(){
	document.getElementById("portfolio").hidden = true ;
});
//----------------------------------------------

//----------------------- Input Maker Function -----------------------
function addInput(toAppend, title, plcHldr, inptOrtxt){
	const lblPro = document.createElement("label");
	lblPro.textContent = title;
	lblPro.style.marginTop = "15px";
	lblPro.style.marginBottom = "5px";
	
	toAppend.appendChild(lblPro);
	
	let inptPro;

	if(inptOrtxt === 1){
		inptPro = document.createElement("input");
	}
	else if(inptOrtxt === 2){
		inptPro = document.createElement("Textarea");
		inptPro.rows = "4";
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

//----------------- Portfolio Add -----------------
const btnAddPort = document.getElementById("btn-add-Portfolio");

let portNum = 0;

btnAddPort.addEventListener("click", function(){
	const secPort = document.createElement("section");
	secPort.className = "card";
	
	const divPort_btn_h3 = document.createElement("div");
		divPort_btn_h3.style.display = "grid";
		divPort_btn_h3.style.gridTemplateColumns = "repeat(2,1fr)";
		
		const h3 = document.createElement("h3");
		portNum++;
		h3.textContent = "Portfolio " + portNum;
		divPort_btn_h3.appendChild(h3);
		
		const rmvPort = document.createElement("button");
		rmvPort.textContent = "x";
		rmvPort.className = "rmvButtons";
		divPort_btn_h3.appendChild(rmvPort);
		
		rmvPort.addEventListener("click", function(){
			secPort.remove();
			portNum--;
			
			const allPortHeading = mainTag.querySelectorAll("section h3");
			
			for(let i = 0 ; i < allPortHeading.length ; i++){
				allPortHeading[i].textContent = "Portfolio " + (i+1);
			}
		});
		
		secPort.appendChild(divPort_btn_h3);
		
	addInput(secPort, "Name : ", "Enter your Name.....", 1);
	addInput(secPort, "About : ", "Enter something about yourself.....", 2);
	addInput(secPort, "Skills : ", "Enter your skills seperated by commas.....", 1);

//----------------- Porject Add Button -----------------
	const btnAddPro = document.createElement("button");
	btnAddPro.textContent = "Add Project";
	secPort.appendChild(btnAddPro);
	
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
		
		for(let i=0; i<inptTitle.length; i++){
			addInput(artl, inptTitle[i], inptPlcHldr[i], 1);
		}
		
		divAllPro.appendChild(artl);
		artl.scrollIntoView({behavior: "smooth"});
	});
//--------------------------------------------------------
	
	
	
	const divAllPro = document.createElement("article");
	divAllPro.style.border = "3px solid lightblue";
	divAllPro.style.borderRadius = "8px";
	divAllPro.style.margin = "10px 20PX";
	divAllPro.style.paddingTop = "10px";
	divAllPro.className = "div-all-projects";
	secPort.appendChild(divAllPro);
	
//----------------- Open Portfolio Button -----------------
	const btnOpenPort = document.createElement("button");
	btnOpenPort.id = "lnkPort";
	btnOpenPort.textContent = "Open Portfolio";
	secPort.appendChild(btnOpenPort);

	btnOpenPort.addEventListener("click",function(){

		const allFields = secPort.querySelectorAll(".inptFields");

		document.getElementById("portGenrator").hidden = true;
		document.getElementById("portfolio").hidden = false;

		const usrName = document.getElementById("usrName");
		const usrCopyRight = document.getElementById("usrCopyRight");
		const usrAbout = document.getElementById("usrAbout");
		const usrSkills = document.getElementById("usrSkills");
		const usrProjects = document.getElementById("usrProjects");
	
		usrName.textContent = allFields[0].value;
		usrCopyRight.textContent = "© " + allFields[0].value;
		usrAbout.textContent = allFields[1].value;
		
		usrSkills.innerHTML = "";
		const allSkills = allFields[2].value.split(",").map(skill => skill.trim());
		for(let i = 0 ; i < allSkills.length ; i++){
			const li = document.createElement("li");
			li.textContent = allSkills[i];
			usrSkills.appendChild(li);
		}
	
		usrProjects.innerHTML = "";
		let proInfo = 3;
		for(let i = 0 ; i < divAllPro.querySelectorAll("article").length ; i++){
		const article = document.createElement("article");
		const h3 = document.createElement("h3");
		const p = document.createElement("p");
		const a = document.createElement("a");

		article.className = "card";

		h3.textContent = allFields[proInfo].value;
		proInfo++;
		p.textContent = allFields[proInfo].value;
		proInfo++;
		a.textContent = "Check Project";
		a.href = allFields[proInfo].value;
		proInfo++;

		article.appendChild(h3);
		article.appendChild(p);
		article.appendChild(a);

		usrProjects.appendChild(article);
		
		window.scrollTo(0,0);
	}
});
//----------------------------------
	
	mainTag.appendChild(secPort);
	secPort.scrollIntoView({behavior: "smooth"});
});

const btnGenPage = document.getElementById("btnGenPage");

btnGenPage.addEventListener("click", function(){
	document.getElementById("portGenrator").hidden = false;
	document.getElementById("portfolio").hidden = true;
});

