import { SIGNATURE } from "@/lib/site";

/*
   Écran d'arrivée : grand fond cuir (la couleur du logo), le logo et la
   signature en jaune doré, puis le site apparaît. Animation 100 % CSS :
   elle se termine seule même sans JavaScript. Une seule fois par visite
   (sessionStorage), un clic ou une touche la passe.
*/
const SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem("june-intro")){d.classList.add("intro-vue")}else{sessionStorage.setItem("june-intro","1");var s=function(){d.classList.add("intro-vue")};addEventListener("keydown",s,{once:true});document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".intro"))s()})}}catch(e){}`;

export default function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div className="intro" aria-hidden="true">
        <div className="intro__in">
          <p className="intro__mark">
            JUNE<span className="intro__star">✦</span>
          </p>
          <p className="intro__studio">Content Studio</p>
          <p className="intro__sig">{SIGNATURE}</p>
        </div>
      </div>
    </>
  );
}
