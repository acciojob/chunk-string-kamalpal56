function stringChop(str, size) {
  // your code here
	let arr=[];
	if(str.length==0){
return [""];}
	let count=0;
	let ans="";
	for(let i=0; i<str.length; i++){
		if(count==size){
			arr.push(ans);
			ans="";
			count=0;
 }
		ans+=str[i];
		count++;
}
	if(ans!=""){
	arr.push(ans);  }
	return arr;
}

// Do not change the code below
// const str = prompt("Enter String.");
// const size = prompt("Enter Chunk Size.");
// alert(stringChop(str, size));  
