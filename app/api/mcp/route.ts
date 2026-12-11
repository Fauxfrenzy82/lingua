import { getLanguage, getLesson, languages } from "@/lib/curriculum";
import { spanishCourse, resourceLibrary } from "@/lib/spanish-roadmap";
import { NextRequest, NextResponse } from "next/server";

const tools=[
 {name:"list_languages",description:"List the Spanish learning pathway and its CEFR levels.",inputSchema:{type:"object",properties:{},additionalProperties:false}},
 {name:"get_curriculum",description:"Get the CEFR levels and lesson titles for a language. language must be es.",inputSchema:{type:"object",properties:{language:{type:"string",enum:["es"]}},required:["language"],additionalProperties:false}},
 {name:"get_lesson",description:"Retrieve the complete authored Spanish session including instruction, model language, listening, reading, speaking, writing, culture, quiz and rubric.",inputSchema:{type:"object",properties:{language:{type:"string",enum:["es"]},lesson_id:{type:"string"}},required:["language","lesson_id"],additionalProperties:false}},
 {name:"get_course_map",description:"Retrieve the complete Spanish CEFR A1-C2 course map with 36 units and their outcomes.",inputSchema:{type:"object",properties:{},additionalProperties:false}},
 {name:"get_course_unit",description:"Retrieve one unit outcomes, grammar, communication functions, skills, cultural coverage and checkpoint.",inputSchema:{type:"object",properties:{level:{type:"string",enum:["A1","A2","B1","B2","C1","C2"]},unit_id:{type:"string"}},required:["level","unit_id"],additionalProperties:false}},
 {name:"list_learning_resources",description:"List curated Spanish learning resources with level, purpose and cost information.",inputSchema:{type:"object",properties:{},additionalProperties:false}}
];
function rpc(id:unknown,result:unknown){return NextResponse.json({jsonrpc:"2.0",id,result});}
function error(id:unknown,code:number,message:string){return NextResponse.json({jsonrpc:"2.0",id,error:{code,message}});}
export async function GET(){return NextResponse.json({name:"lingua-mcp",version:"1.0.0",transport:"MCP Streamable HTTP",endpoint:"POST /api/mcp",tools:tools.map(t=>t.name)});}
export async function POST(req:NextRequest){
 let body:any;try{body=await req.json()}catch{return error(null,-32700,"Parse error")}
 const id=body.id??null;
 if(body.method==="initialize")return rpc(id,{protocolVersion:body.params?.protocolVersion??"2025-03-26",capabilities:{tools:{}},serverInfo:{name:"lingua",version:"1.0.0"}});
 if(body.method==="notifications/initialized")return new NextResponse(null,{status:202});
 if(body.method==="ping")return rpc(id,{});
 if(body.method==="tools/list")return rpc(id,{tools});
 if(body.method==="tools/call"){
  const name=body.params?.name;const args=body.params?.arguments??{};
  let data:unknown;
  if(name==="list_languages")data=languages.map(l=>({id:l.id,name:l.name,native:l.native,levels:l.levels.map(v=>v.id)}));
  else if(name==="get_curriculum"){if(args.language!=="es")return error(id,-32602,"language must be es");const l=getLanguage(args.language);data={language:l.name,levels:l.levels.map(v=>({id:v.id,title:v.title,description:v.description,lessons:v.lessons.map(x=>({id:x.id,title:x.title,duration:x.duration}))}))};}
  else if(name==="get_lesson"){if(args.language!=="es"||typeof args.lesson_id!=="string")return error(id,-32602,"language must be es and lesson_id is required");const found=getLesson("es",args.lesson_id);if(!found)return error(id,-32004,"Lesson not found");data={language:found.language.name,level:found.level.id,lesson:found.lesson};}
  else if(name==="get_course_map")data=spanishCourse;
  else if(name==="get_course_unit"){if(typeof args.level!=="string"||typeof args.unit_id!=="string")return error(id,-32602,"level and unit_id are required");const stage=spanishCourse.find(s=>s.level===args.level);const unit=stage?.units.find(u=>u.id===args.unit_id);if(!unit)return error(id,-32004,"Course unit not found");data={level:stage?.level,title:stage?.title,unit};}
  else if(name==="list_learning_resources")data=resourceLibrary;
  else return error(id,-32601,"Unknown tool");
  return rpc(id,{content:[{type:"text",text:JSON.stringify(data)}],structuredContent:data,isError:false});
 }
 if(body.method==="resources/list")return rpc(id,{resources:[{uri:"lingua://curriculum",name:"LINGUA Spanish starter lessons",mimeType:"application/json"},{uri:"lingua://spanish-course-map",name:"Spanish CEFR A1-C2 course map",mimeType:"application/json"},{uri:"lingua://resources",name:"Curated Spanish learning resources",mimeType:"application/json"}]});
 if(body.method==="resources/read"){const uri=body.params?.uri;let payload:unknown;if(uri==="lingua://curriculum")payload=languages.map(l=>({id:l.id,name:l.name,levels:l.levels.map(v=>({id:v.id,lessons:v.lessons.map(x=>({id:x.id,title:x.title}))}))}));else if(uri==="lingua://spanish-course-map")payload=spanishCourse;else if(uri==="lingua://resources")payload=resourceLibrary;else return error(id,-32004,"Resource not found");return rpc(id,{contents:[{uri,mimeType:"application/json",text:JSON.stringify(payload)}]});}
 return error(id,-32601,"Method not found");
}
