import { authoredSpanishSessions } from "@/lib/spanish-sessions";
import { spanishCourse } from "@/lib/spanish-roadmap";

export type LanguageId = "es";
export type LevelId = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type Lesson = (typeof authoredSpanishSessions)[number] & { type:string; writingPrompt:string; videoId?:string };
export type Level = { id:LevelId; title:string; description:string; lessons:Lesson[] };
export type Language = { id:LanguageId; name:string; native:string; flag:string; tagline:string; accent:string; levels:Level[] };

const levelNames:Record<LevelId,{title:string;description:string}> = {
 A1:{title:"Beginner · Breakthrough",description:"Build a reliable foundation for everyday communication."},
 A2:{title:"Elementary · Waystage",description:"Manage familiar exchanges, past events and practical needs."},
 B1:{title:"Intermediate · Threshold",description:"Become an independent user who can explain, narrate and discuss."},
 B2:{title:"Upper intermediate · Vantage",description:"Argue, synthesise and communicate with precision across contexts."},
 C1:{title:"Advanced · Effective operational proficiency",description:"Use Spanish flexibly for complex academic, professional and cultural purposes."},
 C2:{title:"Mastery · Proficiency",description:"Interpret nuance and express complex meanings with exceptional control."}
};
const levels:Level[] = spanishCourse.map(stage=>{
 const id=stage.level as LevelId;
 return {id,title:levelNames[id].title,description:levelNames[id].description,
  lessons:authoredSpanishSessions.filter(s=>s.level===id).map(s=>({...s,type:s.title.split(":")[0],writingPrompt:s.writingPrompt}))};
});
export const languages:Language[]=[{id:"es",name:"Spanish",native:"Español",flag:"🇪🇸",tagline:"A living language across continents.",accent:"#d9e8c7",levels}];
export function getLanguage(_id:string){return languages[0]}
export function getLesson(_languageId:string,lessonId:string){
 const language=languages[0];
 for(const level of language.levels){const lesson=level.lessons.find(item=>item.id===lessonId);if(lesson)return {language,level,lesson}}
 return null;
}
