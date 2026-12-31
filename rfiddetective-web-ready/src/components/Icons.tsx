export function Icon({name}:{name:string}){
 const paths:Record<string,string>={
 arrow:'M4 12h16m-6-6 6 6-6 6',
 up:'M12 20V4m-6 6 6-6 6 6',
 out:'M5 19 19 5M6 5h13v13',
 play:'M8 5v14l11-7z',
 pause:'M8 5v14M16 5v14',
 close:'M5 5l14 14M5 19 19 5',
 menu:'M2 8h20M2 16h20',
 spin:'M5 8C-3 11 3 17 12 17s15-6 7-9M9 14l3 3-3 3M12 4v6',
 radio:'M8.3 7a6.2 6.2 0 0 0 0 10M5 3.8a10.7 10.7 0 0 0 0 16.4M15.7 7a6.2 6.2 0 0 1 0 10M19 3.8a10.7 10.7 0 0 1 0 16.4M10.3 12a1.7 1.7 0 1 0 3.4 0 1.7 1.7 0 1 0-3.4 0',
 wave:'M2 12h4l3-8 5 16 3-8h5',
 display:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM8 6h8M8 9h5M11 19h2',
 bt:'m6 6 12 12-6 4V2l6 4L6 18',
 plus:'M5 12h14M12 5v14',
 check:'m5 12 4 4L19 6',
 email:'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-1 2 9 6 9-6'
 };
 return <svg aria-hidden="true" className={'icon '+name} viewBox="0 0 24 24"><path d={paths[name]}/></svg>
}
export function Brand(){
 return <a className="brand" href="#top" aria-label="RFID Detective by RFID Research Group, back to top"><span className="logo"/><span>RFID Detective</span></a>
}
