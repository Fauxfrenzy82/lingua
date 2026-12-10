import { getLanguage, getLesson, languages } from "@/lib/curriculum";
import { NextRequest, NextResponse } from "next/server";

const tools=[
 {name:"list_languages",description:"List the languages available in LINGUA and their CEFR learning paths.",inputSchema:{type:"object",properties:{},additionalProperties:false}},
 {name:"get_curriculum",description:"Get the CEFR levels and lesson titles for a language. language must be es, de, or el.",inputSchema:{type:"object",properties:{language:{type:"string",enum:["es","de","el"]}},required:["language"],additionalProperties:false}},
 {name:"get_lesson",description:"Retrieve the lesson explanation, examples, vocabulary, quiz and writing task by language and lesson ID.",inputSchema:{type:"object",properties:{language:{type:"string",enum:["es","de","el"]},lesson_id:{type:"string"}},required:["language","lesson_id"],additionalProperties:false}}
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
  else if(name==="get_curriculum"){if(!["es","de","el"].includes(args.language))return error(id,-32602,"language must be es, de, or el");const l=getLanguage(args.language);data={language:l.name,levels:l.levels.map(v=>({id:v.id,title:v.title,description:v.description,lessons:v.lessons.map(x=>({id:x.id,title:x.title,duration:x.duration}))}))};}
  else if(name==="get_lesson"){if(typeof args.language!=="string"||typeof args.lesson_id!=="string")return error(id,-32602,"language and lesson_id are required");const found=getLesson(args.language,args.lesson_id);if(!found)return error(id,-32004,"Lesson not found");data={language:found.language.name,level:found.level.id,lesson:found.lesson};}
  else return error(id,-32601,"Unknown tool");
  return rpc(id,{content:[{type:"text",text:JSON.stringify(data)}],structuredContent:data,isError:false});
 }
 if(body.method==="resources/list")return rpc(id,{resources:[{uri:"lingua://curriculum",name:"LINGUA curriculum",mimeType:"application/json"}]});
 if(body.method==="resources/read"){if(body.params?.uri!=="lingua://curriculum")return error(id,-32004,"Resource not found");return rpc(id,{contents:[{uri:"lingua://curriculum",mimeType:"application/json",text:JSON.stringify(languages.map(l=>({id:l.id,name:l.name,levels:l.levels.map(v=>({id:v.id,lessons:v.lessons.map(x=>x.id)}))})))}]});}
 return error(id,-32601,"Method not found");
}
