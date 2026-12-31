export const email="michelle@rfidresearchgroup.com";
export function enquire(topic:string,body=""){
 return "mailto:"+email+"?subject="+encodeURIComponent("PandoraHack — "+topic)+"&body="+encodeURIComponent("Hi Michelle,\n\n"+body+"\n\nBest regards,\n")
}
export const series=[
 {slug:"pandoradeck",name:"PandoraDeck",category:"Cyberdeck",summary:"A portable cyberdeck for hands-on computing.",use:"Typing and computing away from a desk",idea:"If you want a keyboard and a screen in one portable setup, start here. This concept folds both into a compact case, so you can work without balancing a separate phone or tablet.",pending:"Processor, operating system, battery life and dimensions",parts:"Display, keyboard, main board and base",alt:"Compact folding computer with a dark keyboard, orange accents and a purple waveform on screen"},
 {slug:"pandoradock",name:"PandoraDock",category:"Phone accessory",summary:"A compact hardware add-on for your phone.",use:"Extending the capabilities of your existing phone",idea:"PandoraDock is a multifunction accessory for the phone you already carry. The illustration explores one possible design with a physical dial. The controls and supported functions are still under development.",pending:"Phone compatibility, connection type and supported functions",parts:"Dial, control panel, circuit board and housing",alt:"Graphite phone accessory with a textured grip, dial and blue indicator"},
 {slug:"pandoraphone",name:"PandoraPhone",category:"AI phone",summary:"A secondary phone for exploring mobile AI.",use:"Trying mobile AI workflows on a separate device",idea:"PandoraPhone puts mobile AI experiments on a dedicated handset. It is intended for people who want to keep a second device for evaluating apps and workflows alongside their everyday phone.",pending:"AI features, processing location, mobile networks and operating system",parts:"Display, electronics and rear shell",alt:"A second handset concept with a violet waveform on a black display"},
 {slug:"esp32-dev-2-1",name:"ESP32 Dev 2.1",category:"Development board",summary:"An ESP32 platform for embedded projects.",use:"Building and testing electronics prototypes",idea:"Start with the board when you want to build your own device. The concept focuses on direct access to the electronics for prototyping, with room for connections around the edges.",pending:"Module variant, pinout, interfaces and software support",parts:"Components and board layout",alt:"Violet development board with two rows of pins and a central module"},
];
export const directPrices: Record<string, number | null> = {
  pandoradeck: null,
  pandoradock: null,
  pandoraphone: null,
  "esp32-dev-2-1": null,
};

export const distributorNetwork = [
  { region: "USA / Canada", name: "Hacker Warehouse", url: "https://hackerwarehouse.com/" },
  { region: "Asia", name: "Hacker Warehouse Asia", url: "https://hackerwarehouse.asia/" },
  { region: "Middle East", name: "Hacker Warehouse Middle East", url: "https://hackerwarehouse.me/" },
  { region: "Australia", name: "OzHack", url: "https://ozhack.com/" },
  { region: "United Kingdom", name: "KSEC UK", url: "https://eu.ksec.co.uk/" },
  { region: "Belgium", name: "KSEC Labs", url: "https://labs.ksec.co.uk/" },
  { region: "France", name: "Lab401", url: "https://lab401.com/" },
];
