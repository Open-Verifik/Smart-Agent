function r(e){let[,i]=/identity_verification_(limit|required)/.exec(e??"")??[];return i?i==="limit"?"limit":"verification_required":null}export{r as a};
