export function LinkArrow({down=false}:{down?:boolean}){
  return <svg className="os-link-arrow" aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path transform={down?'rotate(90 12 12)':undefined} d="M5 19 19 5M5 5h14v14"/>
  </svg>;
}
