import{r as u,g as kn,j as o,C as L,p as En,W as Tn,u as ee,a as jn,b as Cn,d as Nn,s as ge,e as Be,f as Rn,h as Sn,M as Ln,i as ye,P as In,k as Pn,T as It,l as Pt,m as $n,n as An,o as Mn,c as Dn}from"./Labspace-D0TvhVcQ.js";function We(e,t,n){if(t===!1)return null;const a={...e&&typeof e=="object"?e:{},...t&&typeof t=="object"?t:{}};return a.endpoint?{endpoint:String(a.endpoint).replace(/\/+$/,""),labId:a.labId||n,presence:a.presence!==!1,identity:a.identity==="anonymous"?"anonymous":"optional-name"}:null}const He=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,$t=/^[\\/]{2}/;function On(e,t){return t+e.replace(/\\/g,"/")}const ot="popstate";function it(e){return typeof e=="object"&&e!=null&&"pathname"in e&&"search"in e&&"hash"in e&&"state"in e&&"key"in e}function Un(e={}){function t(s,r){let{pathname:i="/",search:l="",hash:c=""}=G(s.location.hash.substring(1));return!i.startsWith("/")&&!i.startsWith(".")&&(i="/"+i),Pe("",{pathname:i,search:l,hash:c},r.state&&r.state.usr||null,r.state&&r.state.key||"default")}function n(s,r){let i=s.document.querySelector("base"),l="";if(i&&i.getAttribute("href")){let c=s.location.href,d=c.indexOf("#");l=d===-1?c:c.slice(0,d)}return l+"#"+(typeof r=="string"?r:re(r))}function a(s,r){K(s.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(r)})`)}return Bn(t,n,a,e)}function I(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function K(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Fn(){return Math.random().toString(36).substring(2,10)}function lt(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function Pe(e,t,n=null,a,s){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?G(t):t,state:n,key:t&&t.key||a||Fn(),mask:s}}function re({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function G(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function Bn(e,t,n,a={}){let{window:s=document.defaultView,v5Compat:r=!1}=a,i=s.history,l="POP",c=null,d=f();d==null&&(d=0,i.replaceState({...i.state,idx:d},""));function f(){return(i.state||{idx:null}).idx}function m(){l="POP";let g=f(),w=g==null?null:g-d;d=g,c&&c({action:l,location:v.location,delta:w})}function h(g,w){l="PUSH";let x=it(g)?g:Pe(v.location,g,w);n&&n(x,g),d=f()+1;let y=lt(x,d),_=v.createHref(x.mask||x);try{i.pushState(y,"",_)}catch(T){if(T instanceof DOMException&&T.name==="DataCloneError")throw T;s.location.assign(_)}r&&c&&c({action:l,location:v.location,delta:1})}function p(g,w){l="REPLACE";let x=it(g)?g:Pe(v.location,g,w);n&&n(x,g),d=f();let y=lt(x,d),_=v.createHref(x.mask||x);i.replaceState(y,"",_),r&&c&&c({action:l,location:v.location,delta:0})}function b(g){return Wn(s,g)}let v={get action(){return l},get location(){return e(s,i)},listen(g){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(ot,m),c=g,()=>{s.removeEventListener(ot,m),c=null}},createHref(g){return t(s,g)},createURL:b,encodeLocation(g){let w=b(g);return{pathname:w.pathname,search:w.search,hash:w.hash}},push:h,replace:p,go(g){return i.go(g)}};return v}function Wn(e,t,n=!1){let a="http://localhost";e&&(a=e.location.origin!=="null"?e.location.origin:e.location.href),I(a,"No window.location.(origin|href) available to create URL");let s=typeof t=="string"?t:re(t);return s=s.replace(/ $/,"%20"),!n&&$t.test(s)&&(s=a+s),new URL(s,a)}function At(e,t,n="/"){return Hn(e,t,n,!1)}function Hn(e,t,n,a,s){let r=q((typeof t=="string"?G(t):t).pathname||"/",n);if(r==null)return null;let i=zn(e),l=null,c=aa(r);for(let d=0;l==null&&d<i.length;++d)l=na(i[d],c,a);return l}function zn(e){let t=Mt(e);return Kn(t),t}function Mt(e,t=[],n=[],a="",s=!1){let r=(i,l,c=s,d)=>{let f={relativePath:d===void 0?i.path||"":d,caseSensitive:i.caseSensitive===!0,childrenIndex:l,route:i};if(f.relativePath.startsWith("/")){if(!f.relativePath.startsWith(a)&&c)return;I(f.relativePath.startsWith(a),`Absolute route path "${f.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),f.relativePath=f.relativePath.slice(a.length)}let m=F([a,f.relativePath]),h=n.concat(f);i.children&&i.children.length>0&&(I(i.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${m}".`),Mt(i.children,t,h,m,c)),!(i.path==null&&!i.index)&&t.push({path:m,score:ea(m,i.index),routesMeta:h.map((p,b)=>{let[v,g]=Ut(p.relativePath,p.caseSensitive,b===h.length-1);return{...p,matcher:v,compiledParams:g}})})};return e.forEach((i,l)=>{if(i.path===""||!i.path?.includes("?"))r(i,l);else for(let c of Dt(i.path))r(i,l,!0,c)}),t}function Dt(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,s=n.endsWith("?"),r=n.replace(/\?$/,"");if(a.length===0)return s?[r,""]:[r];let i=Dt(a.join("/")),l=[];return l.push(...i.map(c=>c===""?r:[r,c].join("/"))),s&&l.push(...i),l.map(c=>e.startsWith("/")&&c===""?"/":c)}function Kn(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:ta(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}const Vn=/^:[\w-]+$/,qn=/^:[\w-]+/,Xn=3.5,Yn=3,Jn=2,Gn=1,Qn=10,Zn=-2,ct=e=>e==="*";function ea(e,t){let n=e.split("/"),a=n.length;return n.some(ct)&&(a+=Zn),t&&(a+=Jn),n.filter(s=>!ct(s)).reduce((s,r)=>s+(Vn.test(r)?Yn:qn.test(r)?Xn:r===""?Gn:Qn),a)}function ta(e,t){return e.length===t.length&&e.slice(0,-1).every((n,a)=>n===t[a])?e[e.length-1]-t[t.length-1]:0}function na(e,t,n=!1){let{routesMeta:a}=e,s={},r="/",i=[];for(let l=0;l<a.length;++l){let c=a[l],d=l===a.length-1,f=r==="/"?t:t.slice(r.length)||"/",m={path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h=c.matcher&&c.compiledParams?Ot(m,f,c.matcher,c.compiledParams):be(m,f),p=c.route;if(!h&&d&&n&&!a[a.length-1].route.index&&(h=be({path:c.relativePath,caseSensitive:c.caseSensitive,end:!1},f)),!h)return null;Object.assign(s,h.params),i.push({params:s,pathname:F([r,h.pathname]),pathnameBase:oa(F([r,h.pathnameBase])),route:p}),h.pathnameBase!=="/"&&(r=F([r,h.pathnameBase]))}return i}function be(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=Ut(e.path,e.caseSensitive,e.end);return Ot(e,t,n,a)}function Ot(e,t,n,a){let s=t.match(n);if(!s)return null;let r=s[0],i=r.replace(/(.)\/+$/,"$1"),l=s.slice(1);return{params:a.reduce((c,{paramName:d,isOptional:f},m)=>{if(d==="*"){let p=l[m]||"";i=r.slice(0,r.length-p.length).replace(/(.)\/+$/,"$1")}const h=l[m];return f&&!h?c[d]=void 0:c[d]=(h||"").replace(/%2F/g,"/"),c},{}),pathname:r,pathnameBase:i,pattern:e}}function Ut(e,t=!1,n=!0){K(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],s="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(r,i,l,c,d)=>{if(a.push({paramName:i,isOptional:l!=null}),l){let f=d.charAt(c+r.length);return f&&f!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(?=\/|$|\()/g,"(?:/$1)?");return e.endsWith("*")?(a.push({paramName:"*"}),s+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":e!==""&&e!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,t?void 0:"i"),a]}function aa(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return K(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function q(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function sa(e,t="/"){let{pathname:n,search:a="",hash:s=""}=typeof e=="string"?G(e):e,r;return n?(n=Bt(n),n.startsWith("/")?r=ut(n.substring(1),"/"):r=ut(n,t)):r=t,{pathname:r,search:ia(a),hash:la(s)}}function ut(e,t){let n=Wt(t).split("/");return e.split("/").forEach(a=>{a===".."?n.length>1&&n.pop():a!=="."&&n.push(a)}),n.length>1?n.join("/"):"/"}function Ce(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ra(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Ft(e){let t=ra(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function ze(e,t,n,a=!1){let s;typeof e=="string"?s=G(e):(s={...e},I(!s.pathname||!s.pathname.includes("?"),Ce("?","pathname","search",s)),I(!s.pathname||!s.pathname.includes("#"),Ce("#","pathname","hash",s)),I(!s.search||!s.search.includes("#"),Ce("#","search","hash",s)));let r=e===""||s.pathname==="",i=r?"/":s.pathname,l;if(i==null)l=n;else{let m=t.length-1;if(!a&&i.startsWith("..")){let h=i.split("/");for(;h[0]==="..";)h.shift(),m-=1;s.pathname=h.join("/")}l=m>=0?t[m]:"/"}let c=sa(s,l),d=i&&i!=="/"&&i.endsWith("/"),f=(r||i===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||f)&&(c.pathname+="/"),c}const Bt=e=>e.replace(/[\\/]{2,}/g,"/"),F=e=>Bt(e.join("/")),Wt=e=>e.replace(/\/+$/,""),oa=e=>Wt(e).replace(/^\/*/,"/"),ia=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,la=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;var ca=class{status;statusText;data;error;internal;constructor(e,t,n,a=!1){this.status=e,this.statusText=t||"",this.internal=a,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function ua(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}function da(e){return F(e.map(t=>t.route.path).filter(Boolean))||"/"}const Ht=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function zt(e,t){let n=e;if(typeof n!="string"||!He.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let a=n,s=!1;if(Ht)try{let r=new URL(window.location.href),i=$t.test(n)?new URL(On(n,r.protocol)):new URL(n),l=q(i.pathname,t);i.origin===r.origin&&l!=null?n=l+i.search+i.hash:s=!0}catch{K(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:a,isExternal:s,to:n}}const Kt=["POST","PUT","PATCH","DELETE"];new Set(Kt);const fa=["GET",...Kt];new Set(fa);const ma=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function ha(e){try{return ma.includes(new URL(e).protocol)}catch{return!1}}const te=u.createContext(null);te.displayName="DataRouter";const ve=u.createContext(null);ve.displayName="DataRouterState";const Vt=u.createContext(!1);function pa(){return u.useContext(Vt)}const qt=u.createContext({isTransitioning:!1});qt.displayName="ViewTransition";const ga=u.createContext(new Map);ga.displayName="Fetchers";const ya=u.createContext(null);ya.displayName="Await";const B=u.createContext(null);B.displayName="Navigation";const ie=u.createContext(null);ie.displayName="Location";const W=u.createContext({outlet:null,matches:[],isDataRoute:!1});W.displayName="Route";const Ke=u.createContext(null);Ke.displayName="RouteError";const Xt="REACT_ROUTER_ERROR",ba="REDIRECT",xa="ROUTE_ERROR_RESPONSE";function va(e){if(e.startsWith(`${Xt}:${ba}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t=="object"&&t&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.location=="string"&&typeof t.reloadDocument=="boolean"&&typeof t.replace=="boolean")return t}catch{}}function wa(e){if(e.startsWith(`${Xt}:${xa}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t=="object"&&t&&typeof t.status=="number"&&typeof t.statusText=="string")return new ca(t.status,t.statusText,t.data)}catch{}}function _a(e,{relative:t}={}){I(le(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=u.useContext(B),{hash:s,pathname:r,search:i}=ce(e,{relative:t}),l=r;return n!=="/"&&(l=r==="/"?n:F([n,r])),a.createHref({pathname:l,search:i,hash:s})}function le(){return u.useContext(ie)!=null}function V(){return I(le(),"useLocation() may be used only in the context of a <Router> component."),u.useContext(ie).location}const Yt="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Ve(){let{isDataRoute:e}=u.useContext(W);return e?Ma():ka()}function ka(){I(le(),"useNavigate() may be used only in the context of a <Router> component.");let e=u.useContext(te),{basename:t,navigator:n}=u.useContext(B),{matches:a}=u.useContext(W),{pathname:s}=V(),r=JSON.stringify(Ft(a)),i=u.useRef(!1);return u.useLayoutEffect(()=>{i.current=!0}),u.useCallback((l,c={})=>{if(K(i.current,Yt),!i.current)return;if(typeof l=="number"){n.go(l);return}let d=ze(l,JSON.parse(r),s,c.relative==="path");e==null&&t!=="/"&&(d.pathname=d.pathname==="/"?t:F([t,d.pathname])),(c.replace?n.replace:n.push)(d,c.state,c)},[t,n,r,s,e])}u.createContext(null);function we(){let{matches:e}=u.useContext(W);return e[e.length-1]?.params??{}}function ce(e,{relative:t}={}){let{matches:n}=u.useContext(W),{pathname:a}=V(),s=JSON.stringify(Ft(n));return u.useMemo(()=>ze(e,JSON.parse(s),a,t==="path"),[e,s,a,t])}function Ea(e,t){return Jt(e,t)}function Jt(e,t,n){I(le(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:a}=u.useContext(B),{matches:s}=u.useContext(W),r=s[s.length-1],i=r?r.params:{};r&&r.pathname;let l=r?r.pathnameBase:"/";r&&r.route;let c=V(),d;if(t){let b=typeof t=="string"?G(t):t;I(l==="/"||b.pathname?.startsWith(l),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${l}" but pathname "${b.pathname}" was given in the \`location\` prop.`),d=b}else d=c;let f=d.pathname||"/",m=f;if(l!=="/"){let b=l.replace(/^\//,"").split("/");m="/"+f.replace(/^\//,"").split("/").slice(b.length).join("/")}let h=n&&n.state.matches.length?n.state.matches.map(b=>Object.assign(b,{route:n.manifest[b.route.id]||b.route})):At(e,{pathname:m}),p=Sa(h&&h.map(b=>Object.assign({},b,{params:Object.assign({},i,b.params),pathname:F([l,a.encodeLocation?a.encodeLocation(b.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:b.pathname]),pathnameBase:b.pathnameBase==="/"?l:F([l,a.encodeLocation?a.encodeLocation(b.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:b.pathnameBase])})),s,n);return t&&p?u.createElement(ie.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...d},navigationType:"POP"}},p):p}function Ta(){let e=Aa(),t=ua(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null;return u.createElement(u.Fragment,null,u.createElement("h2",null,"Unexpected Application Error!"),u.createElement("h3",{style:{fontStyle:"italic"}},t),n?u.createElement("pre",{style:{padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"}},n):null,null)}const ja=u.createElement(Ta,null);var Ca=class extends u.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static contextType=Vt;static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error("React Router caught the following error during render",e)}render(){let e=this.state.error;if(this.context&&typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){const n=wa(e.digest);n&&(e=n)}let t=e!==void 0?u.createElement(W.Provider,{value:this.props.routeContext},u.createElement(Ke.Provider,{value:e,children:this.props.component})):this.props.children;return this.context?u.createElement(Na,{error:e},t):t}};const Ne=new WeakMap;function Na({children:e,error:t}){let{basename:n}=u.useContext(B);if(typeof t=="object"&&t&&"digest"in t&&typeof t.digest=="string"){let a=va(t.digest);if(a){let s=Ne.get(t);if(s)throw s;let r=zt(a.location,n),i=r.absoluteURL||r.to;if(ha(i))throw new Error("Invalid redirect location");if(Ht&&!Ne.get(t))if(r.isExternal||a.reloadDocument)window.location.href=i;else{const l=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(r.to,{replace:a.replace}));throw Ne.set(t,l),l}return u.createElement("meta",{httpEquiv:"refresh",content:`0;url=${i}`})}}return e}function Ra({routeContext:e,match:t,children:n}){let a=u.useContext(te);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),u.createElement(W.Provider,{value:e},n)}function Sa(e,t=[],n){let a=n?.state;if(e==null){if(!a)return null;if(a.errors)e=a.matches;else if(t.length===0&&!a.initialized&&a.matches.length>0)e=a.matches;else return null}let s=e,r=a?.errors;if(r!=null){let f=s.findIndex(m=>m.route.id&&r?.[m.route.id]!==void 0);I(f>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(r).join(",")}`),s=s.slice(0,Math.min(s.length,f+1))}let i=!1,l=-1;if(n&&a){i=a.renderFallback;for(let f=0;f<s.length;f++){let m=s[f];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(l=f),m.route.id){let{loaderData:h,errors:p}=a,b=m.route.loader&&!h.hasOwnProperty(m.route.id)&&(!p||p[m.route.id]===void 0);if(m.route.lazy||b){n.isStatic&&(i=!0),l>=0?s=s.slice(0,l+1):s=[s[0]];break}}}}let c=n?.onError,d=a&&c?(f,m)=>{c(f,{location:a.location,params:a.matches?.[0]?.params??{},pattern:da(a.matches),errorInfo:m})}:void 0;return s.reduceRight((f,m,h)=>{let p,b=!1,v=null,g=null;a&&(p=r&&m.route.id?r[m.route.id]:void 0,v=m.route.errorElement||ja,i&&(l<0&&h===0?(Da("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,g=null):l===h&&(b=!0,g=m.route.hydrateFallbackElement||null)));let w=t.concat(s.slice(0,h+1)),x=()=>{let y;return p?y=v:b?y=g:m.route.Component?y=u.createElement(m.route.Component,null):m.route.element?y=m.route.element:y=f,u.createElement(Ra,{match:m,routeContext:{outlet:f,matches:w,isDataRoute:a!=null},children:y})};return a&&(m.route.ErrorBoundary||m.route.errorElement||h===0)?u.createElement(Ca,{location:a.location,revalidation:a.revalidation,component:v,error:p,children:x(),routeContext:{outlet:null,matches:w,isDataRoute:!0},onError:d}):x()},null)}function qe(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function La(e){let t=u.useContext(te);return I(t,qe(e)),t}function Ia(e){let t=u.useContext(ve);return I(t,qe(e)),t}function Pa(e){let t=u.useContext(W);return I(t,qe(e)),t}function Xe(e){let t=Pa(e),n=t.matches[t.matches.length-1];return I(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function $a(){return Xe("useRouteId")}function Aa(){let e=u.useContext(Ke),t=Ia("useRouteError"),n=Xe("useRouteError");return e!==void 0?e:t.errors?.[n]}function Ma(){let{router:e}=La("useNavigate"),t=Xe("useNavigate"),n=u.useRef(!1);return u.useLayoutEffect(()=>{n.current=!0}),u.useCallback(async(a,s={})=>{K(n.current,Yt),n.current&&(typeof a=="number"?await e.navigate(a):await e.navigate(a,{fromRouteId:t,...s}))},[e,t])}const dt={};function Da(e,t,n){dt[e]||(dt[e]=!0,K(!1,n))}u.memo(Oa);function Oa({routes:e,manifest:t,future:n,state:a,isStatic:s,onError:r}){return Jt(e,void 0,{manifest:t,state:a,isStatic:s,onError:r})}function H(e){I(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Ua({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:s,static:r=!1,useTransitions:i}){I(!le(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let l=e.replace(/^\/*/,"/"),c=u.useMemo(()=>({basename:l,navigator:s,static:r,useTransitions:i,future:{}}),[l,s,r,i]);typeof n=="string"&&(n=G(n));let{pathname:d="/",search:f="",hash:m="",state:h=null,key:p="default",mask:b}=n,v=u.useMemo(()=>{let g=q(d,l);return g==null?null:{location:{pathname:g,search:f,hash:m,state:h,key:p,mask:b},navigationType:a}},[l,d,f,m,h,p,a,b]);return K(v!=null,`<Router basename="${l}"> is not able to match the URL "${d}${f}${m}" because it does not start with the basename, so the <Router> won't render anything.`),v==null?null:u.createElement(B.Provider,{value:c},u.createElement(ie.Provider,{children:t,value:v}))}function Fa({children:e,location:t}){return Ea($e(e),t)}function $e(e,t=[]){let n=[];return u.Children.forEach(e,(a,s)=>{if(!u.isValidElement(a))return;let r=[...t,s];if(a.type===u.Fragment){n.push.apply(n,$e(a.props.children,r));return}I(a.type===H,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`);let i=a.props;I(!i.index||!i.children,"An index route cannot have child routes.");let l={id:i.id||r.join("-"),caseSensitive:i.caseSensitive,element:i.element,Component:i.Component,index:i.index,path:i.path,middleware:i.middleware,loader:i.loader,action:i.action,hydrateFallbackElement:i.hydrateFallbackElement,HydrateFallback:i.HydrateFallback,errorElement:i.errorElement,ErrorBoundary:i.ErrorBoundary,shouldRevalidate:i.shouldRevalidate,handle:i.handle,lazy:i.lazy};i.children&&(l.children=$e(i.children,r)),n.push(l)}),n}const pe="application/x-www-form-urlencoded";function _e(e){return typeof HTMLElement<"u"&&e instanceof HTMLElement}function Ba(e){return _e(e)&&e.tagName.toLowerCase()==="button"}function Wa(e){return _e(e)&&e.tagName.toLowerCase()==="form"}function Ha(e){return _e(e)&&e.tagName.toLowerCase()==="input"}function za(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Ka(e,t){return e.button===0&&(!t||t==="_self")&&!za(e)}let me=null;function Va(){if(me===null)try{new FormData(document.createElement("form"),0),me=!1}catch{me=!0}return me}const qa=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Re(e){return e!=null&&!qa.has(e)?(K(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${pe}"`),null):e}function Xa(e,t){let n,a,s,r,i;if(Wa(e)){let l=e.getAttribute("action");a=l?q(l,t):null,n=e.getAttribute("method")||"get",s=Re(e.getAttribute("enctype"))||pe,r=new FormData(e)}else if(Ba(e)||Ha(e)&&(e.type==="submit"||e.type==="image")){let l=e.form;if(l==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let c=e.getAttribute("formaction")||l.getAttribute("action");if(a=c?q(c,t):null,n=e.getAttribute("formmethod")||l.getAttribute("method")||"get",s=Re(e.getAttribute("formenctype"))||Re(l.getAttribute("enctype"))||pe,r=new FormData(l,e),!Va()){let{name:d,type:f,value:m}=e;if(f==="image"){let h=d?`${d}.`:"";r.append(`${h}x`,"0"),r.append(`${h}y`,"0")}else d&&r.append(d,m)}}else{if(_e(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n="get",a=null,s=pe,i=e}return r&&s==="text/plain"&&(i=r,r=void 0),{action:a,method:n.toLowerCase(),encType:s,formData:r,body:i}}function Ye(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Gt(e,t){let n=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return n.pathname.endsWith("/")?n.pathname=`${n.pathname}_.${t}`:n.pathname=`${n.pathname}.${t}`,n}async function Ya(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Ja(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function Ga(e,t,n){return ts((await Promise.all(e.map(async a=>{let s=t.routes[a.route.id];if(s){let r=await Ya(s,n);return r.links?r.links():[]}return[]}))).flat(1).filter(Ja).filter(a=>a.rel==="stylesheet"||a.rel==="preload").map(a=>a.rel==="stylesheet"?{...a,rel:"prefetch",as:"style"}:{...a,rel:"prefetch"}))}function ft(e,t,n,a,s,r){let i=(c,d)=>n[d]?c.route.id!==n[d].route.id:!0,l=(c,d)=>n[d].pathname!==c.pathname||n[d].route.path?.endsWith("*")&&n[d].params["*"]!==c.params["*"];return r==="assets"?t.filter((c,d)=>i(c,d)||l(c,d)):r==="data"?t.filter((c,d)=>{let f=a.routes[c.route.id];if(!f||!f.hasLoader)return!1;if(i(c,d)||l(c,d))return!0;if(c.route.shouldRevalidate){let m=c.route.shouldRevalidate({currentUrl:new URL(s.pathname+s.search+s.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:c.params,defaultShouldRevalidate:!0});if(typeof m=="boolean")return m}return!0}):[]}function Qa(e,t,{includeHydrateFallback:n}={}){return Za(e.map(a=>{let s=t.routes[a.route.id];if(!s)return[];let r=[s.module];return s.clientActionModule&&(r=r.concat(s.clientActionModule)),s.clientLoaderModule&&(r=r.concat(s.clientLoaderModule)),n&&s.hydrateFallbackModule&&(r=r.concat(s.hydrateFallbackModule)),s.imports&&(r=r.concat(s.imports)),r}).flat(1))}function Za(e){return[...new Set(e)]}function es(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function ts(e,t){let n=new Set;return new Set(t),e.reduce((a,s)=>{let r=JSON.stringify(es(s));return n.has(r)||(n.add(r),a.push({key:r,link:s})),a},[])}function ns(){let e=u.useContext(te);return Ye(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function as(){let e=u.useContext(ve);return Ye(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}const Je=u.createContext(void 0);Je.displayName="FrameworkContext";function Ge(){let e=u.useContext(Je);return Ye(e,"You must render this element inside a <HydratedRouter> element"),e}function ss(e,t){let n=u.useContext(Je),[a,s]=u.useState(!1),[r,i]=u.useState(!1),{onFocus:l,onBlur:c,onMouseEnter:d,onMouseLeave:f,onTouchStart:m}=t,h=u.useRef(null);u.useEffect(()=>{if(e==="render"&&i(!0),e==="viewport"){let v=w=>{w.forEach(x=>{i(x.isIntersecting)})},g=new IntersectionObserver(v,{threshold:.5});return h.current&&g.observe(h.current),()=>{g.disconnect()}}},[e]),u.useEffect(()=>{if(a){let v=setTimeout(()=>{i(!0)},100);return()=>{clearTimeout(v)}}},[a]);let p=()=>{s(!0)},b=()=>{s(!1),i(!1)};return n?e!=="intent"?[r,h,{}]:[r,h,{onFocus:se(l,p),onBlur:se(c,b),onMouseEnter:se(d,p),onMouseLeave:se(f,b),onTouchStart:se(m,p)}]:[!1,h,{}]}function se(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function rs({page:e,...t}){let n=pa(),{nonce:a}=Ge(),{router:s}=ns(),r=u.useMemo(()=>At(s.routes,e,s.basename),[s.routes,e,s.basename]);return r?(t.nonce==null&&a&&(t={...t,nonce:a}),n?u.createElement(is,{page:e,matches:r,...t}):u.createElement(ls,{page:e,matches:r,...t})):null}function os(e){let{manifest:t,routeModules:n}=Ge(),[a,s]=u.useState([]);return u.useEffect(()=>{let r=!1;return Ga(e,t,n).then(i=>{r||s(i)}),()=>{r=!0}},[e,t,n]),a}function is({page:e,matches:t,...n}){let a=V(),s=u.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let r=Gt(e,"rsc"),i=!1,l=[];for(let c of t)typeof c.route.shouldRevalidate=="function"?i=!0:l.push(c.route.id);return i&&l.length>0&&r.searchParams.set("_routes",l.join(",")),[r.pathname+r.search]},[e,a,t]);return u.createElement(u.Fragment,null,s.map(r=>u.createElement("link",{key:r,rel:"prefetch",as:"fetch",href:r,...n})))}function ls({page:e,matches:t,...n}){let a=V(),{manifest:s,routeModules:r}=Ge(),{loaderData:i,matches:l}=as(),c=u.useMemo(()=>ft(e,t,l,s,a,"data"),[e,t,l,s,a]),d=u.useMemo(()=>ft(e,t,l,s,a,"assets"),[e,t,l,s,a]),f=u.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let p=new Set,b=!1;if(t.forEach(g=>{let w=s.routes[g.route.id];!w||!w.hasLoader||(!c.some(x=>x.route.id===g.route.id)&&g.route.id in i&&r[g.route.id]?.shouldRevalidate||w.hasClientLoader?b=!0:p.add(g.route.id))}),p.size===0)return[];let v=Gt(e,"data");return b&&p.size>0&&v.searchParams.set("_routes",t.filter(g=>p.has(g.route.id)).map(g=>g.route.id).join(",")),[v.pathname+v.search]},[i,a,s,c,t,e,r]),m=u.useMemo(()=>Qa(d,s),[d,s]),h=os(d);return u.createElement(u.Fragment,null,f.map(p=>u.createElement("link",{key:p,rel:"prefetch",as:"fetch",href:p,...n})),m.map(p=>u.createElement("link",{key:p,rel:"modulepreload",href:p,...n})),h.map(({key:p,link:b})=>u.createElement("link",{key:p,nonce:n.nonce,...b,crossOrigin:b.crossOrigin??n.crossOrigin})))}function cs(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}const us=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{us&&(window.__reactRouterVersion="8.3.0")}catch{}function ds({basename:e,children:t,useTransitions:n,window:a}){let s=u.useRef(null);s.current==null&&(s.current=Un({window:a,v5Compat:!0}));let r=s.current,[i,l]=u.useState({action:r.action,location:r.location}),c=u.useCallback(d=>{n===!1?l(d):u.startTransition(()=>l(d))},[n]);return u.useLayoutEffect(()=>r.listen(c),[r,c]),u.createElement(Ua,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:r,useTransitions:n})}const X=u.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:s,reloadDocument:r,replace:i,mask:l,state:c,target:d,to:f,preventScrollReset:m,viewTransition:h,defaultShouldRevalidate:p,...b},v){let{basename:g,navigator:w,useTransitions:x}=u.useContext(B),y=typeof f=="string"&&He.test(f),_=zt(f,g);f=_.to;let T=_a(f,{relative:s}),N=V(),k=null;if(l){let A=ze(l,[],N.mask?N.mask.pathname:"/",!0);g!=="/"&&(A.pathname=A.pathname==="/"?g:F([g,A.pathname])),k=w.createHref(A)}let[j,S,R]=ss(a,b),$=ps(f,{replace:i,mask:l,state:c,target:d,preventScrollReset:m,relative:s,viewTransition:h,defaultShouldRevalidate:p,useTransitions:x});function U(A){t&&t(A),A.defaultPrevented||$(A)}let E=!(_.isExternal||r),D=u.createElement("a",{...b,...R,href:(E?k:void 0)||_.absoluteURL||T,onClick:E?U:t,ref:cs(v,S),target:d,"data-discover":!y&&n==="render"?"true":void 0});return j&&!y?u.createElement(u.Fragment,null,D,u.createElement(rs,{page:T})):D});X.displayName="Link";const fs=u.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:s=!1,style:r,to:i,viewTransition:l,children:c,...d},f){let m=ce(i,{relative:d.relative}),h=V(),p=u.useContext(ve),{navigator:b,basename:v}=u.useContext(B),g=p!=null&&vs(m)&&l===!0,w=b.encodeLocation?b.encodeLocation(m).pathname:m.pathname,x=h.pathname,y=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;n||(x=x.toLowerCase(),y=y?y.toLowerCase():null,w=w.toLowerCase()),y&&v&&(y=q(y,v)||y);const _=w!=="/"&&w.endsWith("/")?w.length-1:w.length;let T=x===w||!s&&x.startsWith(w)&&x.charAt(_)==="/",N=y!=null&&(y===w||!s&&y.startsWith(w)&&y.charAt(_)==="/"),k={isActive:T,isPending:N,isTransitioning:g},j=T?t:void 0,S;typeof a=="function"?S=a(k):S=[a,T?"active":null,N?"pending":null,g?"transitioning":null].filter(Boolean).join(" ");let R=typeof r=="function"?r(k):r;return u.createElement(X,{...d,"aria-current":j,className:S,ref:f,style:R,to:i,viewTransition:l},typeof c=="function"?c(k):c)});fs.displayName="NavLink";const ms=u.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:s,state:r,method:i="get",action:l,onSubmit:c,relative:d,preventScrollReset:f,viewTransition:m,defaultShouldRevalidate:h,...p},b)=>{let{useTransitions:v}=u.useContext(B),g=bs(),w=xs(l,{relative:d}),x=i.toLowerCase()==="get"?"get":"post",y=typeof l=="string"&&He.test(l),_=T=>{if(c&&c(T),T.defaultPrevented)return;T.preventDefault();let N=T.nativeEvent.submitter,k=N?.getAttribute("formmethod")||i,j=()=>g(N||T.currentTarget,{fetcherKey:t,method:k,navigate:n,replace:s,state:r,relative:d,preventScrollReset:f,viewTransition:m,defaultShouldRevalidate:h});v&&n!==!1?u.startTransition(()=>j()):j()};return u.createElement("form",{ref:b,method:x,action:w,onSubmit:a?c:_,...p,"data-discover":!y&&e==="render"?"true":void 0})});ms.displayName="Form";function hs(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Qt(e){let t=u.useContext(te);return I(t,hs(e)),t}function ps(e,{target:t,replace:n,mask:a,state:s,preventScrollReset:r,relative:i,viewTransition:l,defaultShouldRevalidate:c,useTransitions:d}={}){let f=Ve(),m=V(),h=ce(e,{relative:i});return u.useCallback(p=>{if(Ka(p,t)){p.preventDefault();let b=n!==void 0?n:re(m)===re(h),v=()=>f(e,{replace:b,mask:a,state:s,preventScrollReset:r,relative:i,viewTransition:l,defaultShouldRevalidate:c});d?u.startTransition(()=>v()):v()}},[m,f,h,n,a,s,t,e,r,i,l,c,d])}let gs=0,ys=()=>`__${String(++gs)}__`;function bs(){let{router:e}=Qt("useSubmit"),{basename:t}=u.useContext(B),n=$a(),a=e.fetch,s=e.navigate;return u.useCallback(async(r,i={})=>{let{action:l,method:c,encType:d,formData:f,body:m}=Xa(r,t);i.navigate===!1?await a(i.fetcherKey||ys(),n,i.action||l,{defaultShouldRevalidate:i.defaultShouldRevalidate,preventScrollReset:i.preventScrollReset,formData:f,body:m,formMethod:i.method||c,formEncType:i.encType||d,flushSync:i.flushSync}):await s(i.action||l,{defaultShouldRevalidate:i.defaultShouldRevalidate,preventScrollReset:i.preventScrollReset,formData:f,body:m,formMethod:i.method||c,formEncType:i.encType||d,replace:i.replace,state:i.state,fromRouteId:n,flushSync:i.flushSync,viewTransition:i.viewTransition})},[a,s,t,n])}function xs(e,{relative:t}={}){let{basename:n}=u.useContext(B),a=u.useContext(W);I(a,"useFormAction must be used inside a RouteContext");let[s]=a.matches.slice(-1),r={...ce(e||".",{relative:t})},i=V();if(e==null){r.search=i.search;let l=new URLSearchParams(r.search),c=l.getAll("index");if(c.some(d=>d==="")){l.delete("index"),c.filter(f=>f).forEach(f=>l.append("index",f));let d=l.toString();r.search=d?`?${d}`:""}}return(!e||e===".")&&s.route.index&&(r.search=r.search?r.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(r.pathname=r.pathname==="/"?n:F([n,r.pathname])),re(r)}function vs(e,{relative:t}={}){let n=u.useContext(qt);I(n!=null,"`useViewTransitionState` must be used within `react-router/dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=Qt("useViewTransitionState"),s=ce(e,{relative:t});if(!n.isTransitioning)return!1;let r=q(n.currentLocation.pathname,a)||n.currentLocation.pathname,i=q(n.nextLocation.pathname,a)||n.nextLocation.pathname;return be(s.pathname,i)!=null||be(s.pathname,r)!=null}var Se={exports:{}};var mt;function ws(){return mt||(mt=1,(function(e){(function(){var t={}.hasOwnProperty;function n(){for(var r="",i=0;i<arguments.length;i++){var l=arguments[i];l&&(r=s(r,a(l)))}return r}function a(r){if(typeof r=="string"||typeof r=="number")return r;if(typeof r!="object")return"";if(Array.isArray(r))return n.apply(null,r);if(r.toString!==Object.prototype.toString&&!r.toString.toString().includes("[native code]"))return r.toString();var i="";for(var l in r)t.call(r,l)&&r[l]&&(i=s(i,l));return i}function s(r,i){return i?r?r+" "+i:r+i:r}e.exports?(n.default=n,e.exports=n):window.classNames=n})()})(Se)),Se.exports}var _s=ws();const ks=kn(_s),Es=["xxl","xl","lg","md","sm","xs"],Ts="xs",Zt=u.createContext({prefixes:{},breakpoints:Es,minBreakpoint:Ts}),{Consumer:ho,Provider:po}=Zt;function js(e,t){const{prefixes:n}=u.useContext(Zt);return e||n[t]||t}const ke=u.forwardRef(({bsPrefix:e,variant:t,animation:n="border",size:a,as:s="div",className:r,...i},l)=>{e=js(e,"spinner");const c=`${e}-${n}`;return o.jsx(s,{ref:l,...i,className:ks(r,c,a&&`${c}-${a}`,t&&`text-${t}`)})});ke.displayName="Spinner";function en(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var s=e.length;for(t=0;t<s;t++)e[t]&&(n=en(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function Y(){for(var e,t,n=0,a="",s=arguments.length;n<s;n++)(e=arguments[n])&&(t=en(e))&&(a&&(a+=" "),a+=t);return a}var ue=e=>typeof e=="number"&&!isNaN(e),J=e=>typeof e=="string",z=e=>typeof e=="function",Cs=e=>J(e)||ue(e),Ae=e=>J(e)||z(e)?e:null,Ns=(e,t)=>e===!1||ue(e)&&e>0?e:t,Me=e=>u.isValidElement(e)||J(e)||z(e)||ue(e);function Rs(e,t,n=300){let{scrollHeight:a,style:s}=e;requestAnimationFrame(()=>{s.minHeight="initial",s.height=a+"px",s.transition=`all ${n}ms`,requestAnimationFrame(()=>{s.height="0",s.padding="0",s.margin="0",setTimeout(t,n)})})}function Ss({enter:e,exit:t,appendPosition:n=!1,collapse:a=!0,collapseDuration:s=300}){return function({children:r,position:i,preventExitTransition:l,done:c,nodeRef:d,isIn:f,playToast:m}){let h=n?`${e}--${i}`:e,p=n?`${t}--${i}`:t,b=u.useRef(0);return u.useLayoutEffect(()=>{let v=d.current,g=h.split(" "),w=x=>{x.target===d.current&&(m(),v.removeEventListener("animationend",w),v.removeEventListener("animationcancel",w),b.current===0&&x.type!=="animationcancel"&&v.classList.remove(...g))};v.classList.add(...g),v.addEventListener("animationend",w),v.addEventListener("animationcancel",w)},[]),u.useEffect(()=>{let v=d.current,g=()=>{v.removeEventListener("animationend",g),a?Rs(v,c,s):c()};f||(l?g():(b.current=1,v.className+=` ${p}`,v.addEventListener("animationend",g)))},[f]),L.createElement(L.Fragment,null,r)}}function ht(e,t){return{content:tn(e.content,e.props),containerId:e.props.containerId,id:e.props.toastId,theme:e.props.theme,type:e.props.type,data:e.props.data||{},isLoading:e.props.isLoading,icon:e.props.icon,reason:e.removalReason,status:t}}function tn(e,t,n=!1){return u.isValidElement(e)&&!J(e.type)?u.cloneElement(e,{closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:n}):z(e)?e({closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:n}):e}function Ls({closeToast:e,theme:t,ariaLabel:n="close"}){return L.createElement("button",{className:`Toastify__close-button Toastify__close-button--${t}`,type:"button",onClick:a=>{a.stopPropagation(),e(!0)},"aria-label":n},L.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},L.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function Is({delay:e,isRunning:t,closeToast:n,type:a="default",hide:s,className:r,controlledProgress:i,progress:l,rtl:c,isIn:d,theme:f}){let m=s||i&&l===0,h={animationDuration:`${e}ms`,animationPlayState:t?"running":"paused"};i&&(h.transform=`scaleX(${l})`);let p=Y("Toastify__progress-bar",i?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${f}`,`Toastify__progress-bar--${a}`,{"Toastify__progress-bar--rtl":c}),b=z(r)?r({rtl:c,type:a,defaultClassName:p}):Y(p,r),v={[i&&l>=1?"onTransitionEnd":"onAnimationEnd"]:i&&l<1?null:()=>{d&&n()}};return L.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":m},L.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${f} Toastify__progress-bar--${a}`}),L.createElement("div",{role:"progressbar","aria-hidden":m?"true":"false","aria-label":"notification timer","aria-valuenow":i?Math.round(l*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:b,style:h,...v}))}var Ps=1,nn=()=>`${Ps++}`;function $s(e,t,n){let a=1,s=0,r=[],i=[],l=t,c=new Map,d=new Set,f=x=>(d.add(x),()=>d.delete(x)),m=()=>{i=Array.from(c.values()),d.forEach(x=>x())},h=({containerId:x,toastId:y,updateId:_})=>{let T=x?x!==e:e!==1,N=c.has(y)&&_==null;return T||N},p=(x,y)=>{c.forEach(_=>{var T;(y==null||y===_.props.toastId)&&((T=_.toggle)==null||T.call(_,x))})},b=x=>{var y,_;x.isActive&&((_=(y=x.props)==null?void 0:y.onClose)==null||_.call(y,x.removalReason),x.isActive=!1,n(ht(x,"removed")))},v=x=>{if(x==null)c.forEach(b);else{let y=c.get(x);y&&b(y)}m()},g=()=>{s-=r.length,r=[]},w=x=>{var y,_;let{toastId:T,updateId:N}=x.props,k=N==null;x.staleId&&c.delete(x.staleId),x.isActive=!0,c.set(T,x),m(),n(ht(x,k?"added":"updated")),k&&((_=(y=x.props).onOpen)==null||_.call(y))};return{id:e,props:l,observe:f,toggle:p,removeToast:v,toasts:c,clearQueue:g,buildToast:(x,y)=>{if(h(y))return;let{toastId:_,updateId:T,data:N,staleId:k,delay:j}=y,S=T==null;S&&s++;let R={...l,style:l.toastStyle,key:a++,...Object.fromEntries(Object.entries(y).filter(([U,E])=>E!=null)),toastId:_,updateId:T,data:N,isIn:!1,className:Ae(y.className||l.toastClassName),progressClassName:Ae(y.progressClassName||l.progressClassName),autoClose:y.isLoading?!1:Ns(y.autoClose,l.autoClose),closeToast(U){let E=c.get(_);E&&(E.removalReason=U,v(_))},deleteToast(){if(c.get(_)!=null){if(c.delete(_),s--,s<0&&(s=0),r.length>0){w(r.shift());return}m()}}};R.closeButton=l.closeButton,y.closeButton===!1||Me(y.closeButton)?R.closeButton=y.closeButton:y.closeButton===!0&&(R.closeButton=Me(l.closeButton)?l.closeButton:!0);let $={content:x,props:R,staleId:k};l.limit&&l.limit>0&&s>l.limit&&S?r.push($):ue(j)?setTimeout(()=>{w($)},j):w($)},setProps(x){l=x},setToggle:(x,y)=>{let _=c.get(x);_&&(_.toggle=y)},isToastActive:x=>{var y;return(y=c.get(x))==null?void 0:y.isActive},getSnapshot:()=>i}}var M=new Map,oe=[],De=new Set,As=e=>De.forEach(t=>t(e)),an=()=>M.size>0;function Ms(){oe.forEach(e=>rn(e.content,e.options)),oe=[]}var Ds=(e,{containerId:t})=>{var n;return(n=M.get(t||1))==null?void 0:n.toasts.get(e)};function sn(e,t){var n;if(t)return!!((n=M.get(t))!=null&&n.isToastActive(e));let a=!1;return M.forEach(s=>{s.isToastActive(e)&&(a=!0)}),a}function Os(e){if(!an()){oe=oe.filter(t=>e!=null&&t.options.toastId!==e);return}if(e==null||Cs(e))M.forEach(t=>{t.removeToast(e)});else if(e&&("containerId"in e||"id"in e)){let t=M.get(e.containerId);t?t.removeToast(e.id):M.forEach(n=>{n.removeToast(e.id)})}}var Us=(e={})=>{M.forEach(t=>{t.props.limit&&(!e.containerId||t.id===e.containerId)&&t.clearQueue()})};function rn(e,t){Me(e)&&(an()||oe.push({content:e,options:t}),M.forEach(n=>{n.buildToast(e,t)}))}function Fs(e){var t;(t=M.get(e.containerId||1))==null||t.setToggle(e.id,e.fn)}function on(e,t){M.forEach(n=>{(t==null||!(t!=null&&t.containerId)||t?.containerId===n.id)&&n.toggle(e,t?.id)})}function Bs(e){let t=e.containerId||1;return{subscribe(n){let a=$s(t,e,As);M.set(t,a);let s=a.observe(n);return Ms(),()=>{s(),M.delete(t)}},setProps(n){var a;(a=M.get(t))==null||a.setProps(n)},getSnapshot(){var n;return(n=M.get(t))==null?void 0:n.getSnapshot()}}}function Ws(e){return De.add(e),()=>{De.delete(e)}}function Hs(e){return e&&(J(e.toastId)||ue(e.toastId))?e.toastId:nn()}function de(e,t){return rn(e,t),t.toastId}function Ee(e,t){return{...t,type:t&&t.type||e,toastId:Hs(t)}}function Te(e){return(t,n)=>de(t,Ee(e,n))}function C(e,t){return de(e,Ee("default",t))}C.loading=(e,t)=>de(e,Ee("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...t}));function zs(e,{pending:t,error:n,success:a},s){let r;t&&(r=J(t)?C.loading(t,s):C.loading(t.render,{...s,...t}));let i={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},l=(d,f,m)=>{if(f==null){C.dismiss(r);return}let h={type:d,...i,...s,data:m},p=J(f)?{render:f}:f;return r?C.update(r,{...h,...p}):C(p.render,{...h,...p}),m},c=z(e)?e():e;return c.then(d=>l("success",a,d)).catch(d=>l("error",n,d)),c}C.promise=zs;C.success=Te("success");C.info=Te("info");C.error=Te("error");C.warning=Te("warning");C.warn=C.warning;C.dark=(e,t)=>de(e,Ee("default",{theme:"dark",...t}));function Ks(e){Os(e)}C.dismiss=Ks;C.clearWaitingQueue=Us;C.isActive=sn;C.update=(e,t={})=>{let n=Ds(e,t);if(n){let{props:a,content:s}=n,r={delay:100,...a,...t,toastId:t.toastId||e,updateId:nn()};r.toastId!==e&&(r.staleId=e);let i=r.render||s;delete r.render,de(i,r)}};C.done=e=>{C.update(e,{progress:1})};C.onChange=Ws;C.play=e=>on(!0,e);C.pause=e=>on(!1,e);function Vs(e){var t;let{subscribe:n,getSnapshot:a,setProps:s}=u.useRef(Bs(e)).current;s(e);let r=(t=u.useSyncExternalStore(n,a,a))==null?void 0:t.slice();function i(l){if(!r)return[];let c=new Map;return e.newestOnTop&&r.reverse(),r.forEach(d=>{let{position:f}=d.props;c.has(f)||c.set(f,[]),c.get(f).push(d)}),Array.from(c,d=>l(d[0],d[1]))}return{getToastToRender:i,isToastActive:sn,count:r?.length}}function qs(e){let[t,n]=u.useState(!1),[a,s]=u.useState(!1),r=u.useRef(null),i=u.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:l,pauseOnHover:c,closeToast:d,onClick:f,closeOnClick:m}=e;Fs({id:e.toastId,containerId:e.containerId,fn:n}),u.useEffect(()=>{if(e.pauseOnFocusLoss)return h(),()=>{p()}},[e.pauseOnFocusLoss]);function h(){document.hasFocus()||w(),window.addEventListener("focus",g),window.addEventListener("blur",w)}function p(){window.removeEventListener("focus",g),window.removeEventListener("blur",w)}function b(k){if(e.draggable===!0||e.draggable===k.pointerType){x();let j=r.current;i.canCloseOnClick=!0,i.canDrag=!0,j.style.transition="none",e.draggableDirection==="x"?(i.start=k.clientX,i.removalDistance=j.offsetWidth*(e.draggablePercent/100)):(i.start=k.clientY,i.removalDistance=j.offsetHeight*(e.draggablePercent===80?e.draggablePercent*1.5:e.draggablePercent)/100)}}function v(k){let{top:j,bottom:S,left:R,right:$}=r.current.getBoundingClientRect();k.pointerType==="mouse"&&e.pauseOnHover&&k.clientX>=R&&k.clientX<=$&&k.clientY>=j&&k.clientY<=S?w():g()}function g(){n(!0)}function w(){n(!1)}function x(){i.didMove=!1,document.addEventListener("pointermove",_),document.addEventListener("pointerup",T)}function y(){document.removeEventListener("pointermove",_),document.removeEventListener("pointerup",T)}function _(k){let j=r.current;if(i.canDrag&&j){i.didMove=!0,t&&w(),e.draggableDirection==="x"?i.delta=k.clientX-i.start:i.delta=k.clientY-i.start,i.start!==k.clientX&&(i.canCloseOnClick=!1);let S=e.draggableDirection==="x"?`${i.delta}px, var(--y)`:`0, calc(${i.delta}px + var(--y))`;j.style.transform=`translate3d(${S},0)`,j.style.opacity=`${1-Math.abs(i.delta/i.removalDistance)}`}}function T(){y();let k=r.current;if(i.canDrag&&i.didMove&&k){if(i.canDrag=!1,Math.abs(i.delta)>i.removalDistance){s(!0),e.closeToast(!0),e.collapseAll();return}k.style.transition="transform 0.2s, opacity 0.2s",k.style.removeProperty("transform"),k.style.removeProperty("opacity")}}let N={onPointerDown:b,onPointerUp:v};return l&&c&&(N.onMouseEnter=w,e.stacked||(N.onMouseLeave=g)),m&&(N.onClick=k=>{f&&f(k),i.canCloseOnClick&&d(!0)}),{playToast:g,pauseToast:w,isRunning:t,preventExitTransition:a,toastRef:r,eventHandlers:N}}var ln=typeof window<"u"?u.useLayoutEffect:u.useEffect,je=({theme:e,type:t,isLoading:n,...a})=>L.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:e==="colored"?"currentColor":`var(--toastify-icon-color-${t})`,...a});function Xs(e){return L.createElement(je,{...e},L.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function Ys(e){return L.createElement(je,{...e},L.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function Js(e){return L.createElement(je,{...e},L.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function Gs(e){return L.createElement(je,{...e},L.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function Qs(){return L.createElement("div",{className:"Toastify__spinner"})}var Oe={info:Ys,warning:Xs,success:Js,error:Gs,spinner:Qs},Zs=e=>e in Oe;function er({theme:e,type:t,isLoading:n,icon:a}){let s=null,r={theme:e,type:t};return a===!1||(z(a)?s=a({...r,isLoading:n}):u.isValidElement(a)?s=u.cloneElement(a,r):n?s=Oe.spinner():Zs(t)&&(s=Oe[t](r))),s}var tr=e=>{let{isRunning:t,preventExitTransition:n,toastRef:a,eventHandlers:s,playToast:r}=qs(e),{closeButton:i,children:l,autoClose:c,onClick:d,type:f,hideProgressBar:m,closeToast:h,transition:p,position:b,className:v,style:g,progressClassName:w,updateId:x,role:y,progress:_,rtl:T,toastId:N,deleteToast:k,isIn:j,isLoading:S,closeOnClick:R,theme:$,ariaLabel:U}=e,E=Y("Toastify__toast",`Toastify__toast-theme--${$}`,`Toastify__toast--${f}`,{"Toastify__toast--rtl":T},{"Toastify__toast--close-on-click":R}),D=z(v)?v({rtl:T,position:b,type:f,defaultClassName:E}):Y(E,v),A=er(e),O=!!_||!c,ae={closeToast:h,type:f,theme:$},Z=null;return i===!1||(z(i)?Z=i(ae):u.isValidElement(i)?Z=u.cloneElement(i,ae):Z=Ls(ae)),L.createElement(p,{isIn:j,done:k,position:b,preventExitTransition:n,nodeRef:a,playToast:r},L.createElement("div",{id:N,tabIndex:0,onClick:d,"data-in":j,className:D,...s,style:g,ref:a,...j&&{role:y,"aria-label":U}},A!=null&&L.createElement("div",{className:Y("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!S})},A),tn(l,e,!t),Z,!e.customProgressBar&&L.createElement(Is,{...x&&!O?{key:`p-${x}`}:{},rtl:T,theme:$,delay:c,isRunning:t,isIn:j,closeToast:h,hide:m,type:f,className:w,controlledProgress:O,progress:_||0})))},nr=(e,t=!1)=>({enter:`Toastify--animate Toastify__${e}-enter`,exit:`Toastify--animate Toastify__${e}-exit`,appendPosition:t}),ar=Ss(nr("bounce",!0)),sr={position:"top-right",transition:ar,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:e=>e.altKey&&e.code==="KeyT"};function rr(e){let t={...sr,...e},n=e.stacked,[a,s]=u.useState(!0),r=u.useRef(null),{getToastToRender:i,isToastActive:l,count:c}=Vs(t),{className:d,style:f,rtl:m,containerId:h,hotKeys:p}=t;function b(g){let w=Y("Toastify__toast-container",`Toastify__toast-container--${g}`,{"Toastify__toast-container--rtl":m});return z(d)?d({position:g,rtl:m,defaultClassName:w}):Y(w,Ae(d))}function v(){n&&(s(!0),C.play())}return ln(()=>{var g;if(n){let w=r.current.querySelectorAll('[data-in="true"]'),x=12,y=(g=t.position)==null?void 0:g.includes("top"),_=0,T=0;Array.from(w).reverse().forEach((N,k)=>{let j=N;j.classList.add("Toastify__toast--stacked"),k>0&&(j.dataset.collapsed=`${a}`),j.dataset.pos||(j.dataset.pos=y?"top":"bot");let S=_*(a?.2:1)+(a?0:x*k),R=Math.max(.5,1-(a?T:0));j.style.setProperty("--y",`${y?S:S*-1}px`),j.style.setProperty("--g",`${x}`),j.style.setProperty("--s",`${R}`),_+=j.offsetHeight,T+=.025})}},[a,c,n]),u.useEffect(()=>{function g(w){var x;let y=r.current;p(w)&&((x=y?.querySelector('[tabIndex="0"]'))==null||x.focus(),s(!1),C.pause()),w.key==="Escape"&&(document.activeElement===y||y!=null&&y.contains(document.activeElement))&&(s(!0),C.play())}return document.addEventListener("keydown",g),()=>{document.removeEventListener("keydown",g)}},[p]),L.createElement("section",{ref:r,className:"Toastify",id:h,onMouseEnter:()=>{n&&(s(!1),C.pause())},onMouseLeave:v,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":t["aria-label"]},i((g,w)=>{let x=w.length?{...f}:{...f,pointerEvents:"none"};return L.createElement("div",{tabIndex:-1,className:b(g),"data-stacked":n,style:x,key:`c-${g}`},w.map(({content:y,props:_})=>L.createElement(tr,{..._,stacked:n,collapseAll:v,isIn:l(_.toastId,_.containerId),key:`t-${_.key}`},y)))}))}var or=`:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`,pt=new Map,ir=(e,t)=>{ln(()=>{if(typeof document>"u")return;let n=document,a=pt.get(n);if(a){t&&a.setAttribute("nonce",t);return}let s=n.createElement("style");s.textContent=e,t&&s.setAttribute("nonce",t),n.head.appendChild(s),pt.set(n,s)},[t])};function Qe(e){return ir(or,e.nonce),L.createElement(rr,{...e})}function lr(){const e=new URLSearchParams(window.location.search).get("catalog");return new URL(e||"labs.json",document.baseURI).toString()}function cr(e){return{id:e.id,kind:e.kind==="slides"?"slides":"lab",title:e.title||e.id,description:e.description||"",icon:e.icon||(e.kind==="slides"?"slideshow":"science"),tags:Array.isArray(e.tags)?e.tags:[],estimatedMinutes:e.estimatedMinutes??null,tracking:e.tracking??null,labspaceUrl:new URL(e.path,document.baseURI).toString()}}async function ur(e=lr()){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json(),s=(Array.isArray(n?.labs)?n.labs:[]).filter(r=>r&&r.id&&r.path).map(cr);return s.length?s:null}catch{return null}}const cn=u.createContext({status:"loading",labs:null,hasCatalog:!1,getLab:()=>null});function dr({children:e}){const[t,n]=u.useState(null),[a,s]=u.useState("loading");u.useEffect(()=>{let i=!1;return ur().then(l=>{i||(n(l),s("ready"))}).catch(()=>{i||(n(null),s("ready"))}),()=>{i=!0}},[]);const r=u.useMemo(()=>({status:a,labs:t,hasCatalog:Array.isArray(t)&&t.length>0,getLab:i=>(t||[]).find(l=>l.id===i)||null}),[a,t]);return o.jsx(cn.Provider,{value:r,children:e})}const ne=()=>u.useContext(cn),fr=/^\s*---\s*$/,un=/^\s*(`{3,}|~{3,})/,gt=/^\s*Note:\s?(.*)$/,mr=/^\s*<!--([\s\S]*?)-->/,dn=/^\s*<!--\s*region\s*-->\s*$/;function hr(e){const t=(e??"").split(`
`),n=[];let a=[],s=null;for(let r=0;r<t.length;r++){const i=t[r],l=un.exec(i);if(s){l&&l[1][0]===s[0]&&l[1].length>=s.length&&(s=null),a.push(i);continue}if(l){s=l[1],a.push(i);continue}if(fr.test(i)&&r>0){n.push(a.join(`
`)),a=[];continue}a.push(i)}return n.push(a.join(`
`)),n}function pr(e){const t=e.split(`
`),n=t.findIndex(r=>gt.test(r));if(n<0)return{content:e,notes:""};const s=[gt.exec(t[n])[1],...t.slice(n+1)].join(`
`).trim();return{content:t.slice(0,n).join(`
`),notes:s}}function gr(e){const t=mr.exec(e);if(!t)return{config:{},content:e,configError:null};const n=t[1];if(dn.test(n.trim()?`<!--${n}-->`:""))return{config:{},content:e,configError:null};const a=e.slice(t[0].length);let s;try{s=En(n)}catch(r){return{config:{},content:a,configError:r.message}}return s==null?{config:{},content:a,configError:null}:typeof s!="object"||Array.isArray(s)?{config:{},content:a,configError:"slide config must be a mapping of key: value pairs"}:{config:s,content:a,configError:null}}function yr(e){const t=(e??"").split(`
`),n=[];let a=[],s=null;for(const r of t){const i=un.exec(r);if(s){i&&i[1][0]===s[0]&&i[1].length>=s.length&&(s=null),a.push(r);continue}if(i){s=i[1],a.push(r);continue}if(dn.test(r)){n.push(a.join(`
`).trim()),a=[];continue}a.push(r)}return n.push(a.join(`
`).trim()),n}function fn(e,{chapterId:t,baseUrl:n}={}){return hr(e).map(a=>{const{content:s,notes:r}=pr(a),{config:i,content:l,configError:c}=gr(s);return{config:i,configError:c,notes:r,content:l.trim()}}).filter(a=>a.content!==""||a.notes!==""||Object.keys(a.config??{}).length>0).map((a,s)=>({id:`${t}-${s+1}`,chapterId:t,baseUrl:n,regions:yr(a.content),...a}))}function br({message:e}){return o.jsxs("div",{className:"lab-not-found",children:[o.jsx("h1",{children:"Lab not found"}),o.jsx("p",{children:e}),o.jsx("p",{children:o.jsx(X,{to:"/",children:"Back to all labs"})})]})}function xr(e,t){if(t.status!=="ready")return null;const n=t.labs||[],a=e?t.getLab(e):n.length===1?n[0]:null;return a?{labUrl:a.labspaceUrl,labKey:a.id,basePath:e?`/labs/${a.id}`:""}:{error:e?`Lab "${e}" was not found in the catalog.`:"No lab found. Add one under labs/<id>/ and regenerate the catalog (npm run validate-lab)."}}function Ze({children:e,printMode:t=!1}){const{labId:n,sectionId:a}=we(),s=ne(),r=Ve(),i=u.useMemo(()=>xr(n,s),[n,s]),l=i?.basePath||"",c=u.useCallback(f=>r(`${l}/${f}`),[r,l]),d=u.useMemo(()=>({parseSlides:fn}),[]);return i?i.error?o.jsx(br,{message:i.error}):o.jsx(Tn,{labspaceUrl:i.labUrl,labKey:i.labKey,section:t?void 0:a,onSectionChange:c,loaderOptions:d,printMode:t,documentTitle:!0,children:e},i.labKey):null}const mn=u.createContext({status:"loading",tracking:null,title:null});function vr({children:e}){const[t,n]=u.useState(null),[a,s]=u.useState("loading");u.useEffect(()=>{let i=!1;const l=new URL("config.json",document.baseURI).toString();return fetch(l).then(c=>c.ok?c.json():null).then(c=>{i||(n(c&&typeof c=="object"?c:null),s("ready"))}).catch(()=>{i||(n(null),s("ready"))}),()=>{i=!0}},[]);const r=u.useMemo(()=>({status:a,tracking:t?.tracking||null,title:t?.title||null}),[a,t]);return o.jsx(mn.Provider,{value:r,children:e})}const et=()=>u.useContext(mn),wr=15e3,_r=1e4;function kr(e){if(!e?.endpoint)return null;const t=e.endpoint,n=e.identity!=="anonymous",a=e.presence!==!1,s=e.labId;return{labId:s,heartbeatMs:a?wr:0,track(r,i){const{labVersion:l,sessionId:c,actor:d,avatar:f,...m}=i,h=JSON.stringify({labId:s,labVersion:l,sessionId:c,actor:d?{id:d.id,name:n?d.name:void 0}:void 0,avatar:f,event:r,ts:new Date().toISOString(),...m}),p=`${t}/events`;try{if(navigator.sendBeacon&&navigator.sendBeacon(p,h))return}catch{}try{fetch(p,{method:"POST",body:h,keepalive:!0,headers:{"Content-Type":"text/plain"}}).catch(()=>{})}catch{}},subscribePresence:a?r=>{let i=!1,l=null,c=null;const d=`labId=${encodeURIComponent(s)}`,f=async()=>{try{const h=await fetch(`${t}/presence?${d}`);if(!h.ok)return;const p=await h.json();i||r(p)}catch{}},m=()=>{c||i||(f(),c=setInterval(f,_r))};if(typeof EventSource<"u")try{l=new EventSource(`${t}/stream?${d}`),l.onmessage=h=>{if(!i)try{r(JSON.parse(h.data))}catch{}},l.onerror=()=>{l&&l.readyState===EventSource.CLOSED&&(l=null,m())}}catch{m()}else m();return()=>{i=!0,l&&l.close(),c&&clearInterval(c)}}:void 0}}function hn(){const e=ee(),t=et();return u.useMemo(()=>{const n=We(t?.tracking,e.tracking,e.labKey||"");return kr(n)||void 0},[t,e.tracking,e.labKey])}const yt="labspace-app",Le="labspace-lab";function Er(){const e=ee(),[t,n]=u.useState(!1);u.useEffect(()=>{if(!("caches"in window))return;const r=e.offlineUrls?.[0];r&&caches.match(r,{cacheName:Le}).then(i=>{i&&(n(!0),fetch(r,{cache:"no-store"}).then(l=>l.ok?Promise.all([i.text(),l.text()]):null).then(l=>{!l||l[0]===l[1]||C.warn(o.jsxs("span",{children:["Lab content has been updated."," ",o.jsx("button",{type:"button",className:"btn btn-sm btn-warning ms-1",onClick:()=>Promise.all([caches.delete(yt),caches.delete(Le)]).then(()=>window.location.reload()),children:"Update now"})]}),{autoClose:!1,toastId:"lab-updated"})}).catch(()=>{}))})},[e]);const a=u.useCallback(async()=>{if(!("serviceWorker"in navigator)){C.error("Offline mode is not supported in this browser.");return}const i=(await navigator.serviceWorker.ready).active;if(!i){C.error("Could not prepare offline cache. Try reloading the page.");return}const l=C.loading("Saving lab for offline use..."),c=[window.location.origin+window.location.pathname,new URL("labs.json",document.baseURI).toString(),...e.offlineUrls||[]];for(const f of e.sections){if(!f.contentRaw)continue;const m=/!\[[^\]]*\]\(([^)\s]+)/g;let h;for(;(h=m.exec(f.contentRaw))!==null;){const p=h[1];if(!p.startsWith("http")&&!p.startsWith("data:"))try{c.push(new URL(p,f.baseUrl).toString())}catch{}}}const d=f=>{f.data?.type==="CACHE_COMPLETE"&&(navigator.serviceWorker.removeEventListener("message",d),n(!0),C.update(l,{render:"Lab saved! It will work without an internet connection.",type:"success",isLoading:!1,autoClose:5e3}))};navigator.serviceWorker.addEventListener("message",d),i.postMessage({type:"CACHE_ALL",urls:c})},[e]),s=u.useCallback(async()=>{await Promise.all([caches.delete(yt),caches.delete(Le)]),n(!1),C.dismiss("lab-updated"),C.info("Offline mode disabled. Refresh to load the latest lab content.",{autoClose:5e3})},[]);return"serviceWorker"in navigator?{id:"offline",icon:t?"cloud_off":"download_for_offline",label:t?"Disable offline mode":"Make available offline",onSelect:t?s:a}:null}var tt=jn();function nt({open:e,title:t,name:n,features:a="width=960,height=720,menubar=no,toolbar=no,location=no,status=no",onBlocked:s,onClosed:r}){const[i,l]=u.useState(null);return u.useEffect(()=>{if(!e)return;const c=window.open("",n,a);if(!c){s?.();return}c.document.title=t;const d=c.document.createElement("div");d.className="child-window-root",c.document.body.appendChild(d);const f=Tr(document,c.document),m=jr(document,c.document),h=()=>r?.();c.addEventListener("pagehide",h);const p=()=>c.close();return window.addEventListener("pagehide",p),l(d),()=>{window.removeEventListener("pagehide",p),c.removeEventListener("pagehide",h),f(),m(),l(null),c.close()}},[e,n,t,a]),i}function Tr(e,t){const n='link[rel="stylesheet"], style',a=l=>t.head.appendChild(l.cloneNode(!0)),s=t.createElement("base");s.href=e.baseURI,t.head.appendChild(s);const r=t.createElement("style");r.textContent="html,body{margin:0;height:100%}.child-window-root,.panel-window-root{height:100vh;display:flex;flex-direction:column}",t.head.appendChild(r),e.head.querySelectorAll(n).forEach(a);const i=new MutationObserver(l=>{for(const c of l)c.addedNodes.forEach(d=>{d.nodeType===1&&d.matches?.(n)&&a(d)})});return i.observe(e.head,{childList:!0}),()=>i.disconnect()}function jr(e,t){const n=()=>{const s=e.documentElement.getAttribute("data-bs-theme");s?t.documentElement.setAttribute("data-bs-theme",s):t.documentElement.removeAttribute("data-bs-theme")};n();const a=new MutationObserver(n);return a.observe(e.documentElement,{attributes:!0,attributeFilter:["data-bs-theme"]}),()=>a.disconnect()}function Cr({children:e}){const{poppedOut:t,dockBack:n}=Cn(),a=u.useCallback(()=>{C.error("Couldn't open a new window. Check that pop-ups are allowed for this site."),n()},[n]),s=nt({open:t,title:"Lab terminal",name:"sbxlab-panel",onBlocked:a,onClosed:n});return t?o.jsxs(o.Fragment,{children:[o.jsx(Nr,{onDock:n}),s?tt.createPortal(e,s):null]}):e}function Nr({onDock:e}){return o.jsxs("div",{className:"panel-window-placeholder",children:[o.jsx("span",{className:"material-symbols-outlined panel-window-placeholder-icon",children:"dock_to_right"}),o.jsx("p",{className:"panel-window-placeholder-title",children:"Terminal opened in a separate window"}),o.jsx("p",{className:"panel-window-placeholder-hint",children:"Keep that window on screen while you present. Interact with the lab there."}),o.jsx("button",{type:"button",className:"panel-window-placeholder-btn",onClick:e,children:"Bring it back here"})]})}const Rr=e=>o.jsx(Cr,{children:e});function Sr(){const{labs:e}=ne(),t=Er(),n=hn(),a=(e?.length??0)>1;return o.jsx(Nn,{brand:{logo:"docker.svg",eyebrow:"Labspace",backHref:a?"#/":void 0},menuItems:t?[t]:[],analytics:n,wrapTerminal:Rr,autoSaveId:"persistence"})}function Lr(){return o.jsxs(o.Fragment,{children:[o.jsx(Ze,{children:o.jsx(Sr,{})}),o.jsx(Qe,{position:"bottom-right",theme:"dark"})]})}const Ir=["default","title","section","split","stats","quote","image"],bt=["light","dark","tint"];function Pr(e){if(e==null)return null;const t=Array.isArray(e)?e:String(e).trim().split(/[\s,:]+/).filter(Boolean);if(t.length<2)return null;const n=t.map(a=>Number(a));return n.some(a=>!Number.isFinite(a)||a<=0)?null:n}function pn(e,{workshop:t,variables:n}){const a=n||{},s=(e?.regions??[]).map(m=>ge(m,a)),r=e?.config?.layout,i=Ir.includes(r)?r:"default",l=Pr(e?.config?.columns),c=(()=>{const m=xt(e?.config?.image,e?.baseUrl);return m?{src:m,alt:e?.config?.alt??""}:null})(),d=(()=>{const m=e?.config?.theme;return bt.includes(m)?m:i==="title"||i==="image"?"dark":i==="section"?"tint":bt.includes(t.theme)?t.theme:"light"})(),f=(()=>{const m=e?.config??{},h=t.brand??{},p=b=>m[b]!==void 0?m[b]:h[b];return{eyebrow:p("eyebrow")??"",source:p("source")??"",byline:m.byline??"",logo:xt(p("logo"),e?.baseUrl)??null,showChrome:m.chrome!==!1&&h.chrome!==!1}})();return{regions:s,layout:i,columns:l,image:c,theme:d,chrome:f}}function xt(e,t){if(!e||typeof e!="string"||/^([a-z]+:)?\/\//i.test(e)||e.startsWith("/")||!t)return e;try{return new URL(e,t).toString()}catch{return e}}function vt(e){const t=(e||"").match(/^\s*:::fragment\b/gm);return t?t.length:0}const at=u.createContext(null);function $r({children:e}){const t=ee(),{variables:n}=Be(),{labId:a,sectionId:s}=we(),r=Ve(),i=a?`/labs/${a}`:"",l=u.useMemo(()=>(t.sections||[]).flatMap(R=>R.slides||[]),[t]),c=u.useMemo(()=>{if(!s)return 0;const R=l.findIndex($=>$.id===s);return R<0?0:R},[s,l]),[d,f]=u.useState(0),m=u.useRef(c);u.useEffect(()=>{m.current!==c&&(m.current=c,f(0))},[c]);const h=l[c]??null,p=u.useMemo(()=>h?vt(h.content):0,[h]),b=u.useCallback(R=>{const $=Math.max(0,Math.min(R,l.length-1)),U=l[$];U&&r(`${i}/${U.id}`)},[l,r,i]),v=u.useCallback(()=>{if(d<p){f(R=>R+1);return}b(c+1)},[d,p,b,c]),g=u.useCallback(()=>{if(d>0){f($=>$-1);return}if(c===0)return;const R=l[c-1];f(vt(R.content)),b(c-1)},[d,c,l,b]),w=u.useMemo(()=>h?ge(h.content,n||{}):"",[h,n]),x=u.useMemo(()=>h?ge(h.notes,n||{}):"",[h,n]),{regions:y,layout:_,columns:T,image:N,theme:k,chrome:j}=u.useMemo(()=>pn(h,{workshop:t,variables:n}),[h,t,n]),S=u.useMemo(()=>({slides:l,index:c,total:l.length,current:h,content:w,regions:y,notes:x,layout:_,columns:T,image:N,theme:k,chrome:j,fragment:d,fragmentCount:p,next:v,previous:g,goTo:b,isFirst:c===0,isLast:c===l.length-1}),[l,c,h,w,y,x,_,T,N,k,j,d,p,v,g,b]);return o.jsx(at.Provider,{value:S,children:e})}const Q=()=>u.useContext(at);function Ar({node:e}){const t=Rn(),n=Sn(),a=e?.properties??{},s=t?.resolveTerminalId?.(a.id)??a.id,i=`${((Number(a.height)||320)/19.2).toFixed(2)}cqi`,[l,c]=u.useState(!1),d=u.useCallback(()=>c(!1),[]),f=nt({open:l,title:`Demo terminal — ${s}`,name:"sbxlab-deck-terminal",onBlocked:d,onClosed:d}),m=u.useRef(null);!m.current&&t?.register&&(m.current=v=>t.register(s,v));const h=u.useCallback(()=>{t?.broadcast?.({type:"state"})},[t]),p=u.useCallback(v=>{if(v.key!=="Escape")return;v.stopPropagation(),v.currentTarget.blur();const g=document.activeElement;g&&g!==document.body&&typeof g.blur=="function"&&g.blur()},[]);if(n)return o.jsxs("div",{className:"slide-terminal slide-terminal-print",style:{height:i},children:[o.jsx("div",{className:"slide-terminal-bar",children:o.jsxs("span",{className:"slide-terminal-label",children:[o.jsx("span",{className:"material-symbols-outlined",children:"terminal"}),s]})}),o.jsx("div",{className:"slide-terminal-placeholder",children:"Live demo terminal — run the lab to try it."})]});if(!t?.simulator&&!t?.error)return o.jsx("div",{className:"slide-terminal slide-terminal-missing",children:o.jsxs("p",{children:["No simulator configured for this deck. Add a ",o.jsx("code",{children:"simulator:"})," ","path to its ",o.jsx("code",{children:"labspace.yaml"})," to run live demos."]})});const b=o.jsx(Ln,{ref:m.current,simulator:t.simulator,error:t.error,terminalId:s,onChange:h,subscribe:t.subscribe,className:"slide-terminal-term"});return o.jsxs("div",{className:"slide-terminal",style:{height:i},tabIndex:-1,onKeyDown:p,children:[o.jsxs("div",{className:"slide-terminal-bar",children:[o.jsxs("span",{className:"slide-terminal-label",children:[o.jsx("span",{className:"material-symbols-outlined",children:"terminal"}),s]}),o.jsxs("span",{className:"slide-terminal-actions",children:[o.jsx("span",{className:"slide-terminal-hint",children:"Esc to leave"}),o.jsx("button",{type:"button",className:"slide-terminal-btn",onClick:()=>t.resetAll?.(),title:"Reset the demo",children:o.jsx("span",{className:"material-symbols-outlined",children:"restart_alt"})}),o.jsx("button",{type:"button",className:"slide-terminal-btn",onClick:()=>c(v=>!v),title:l?"Bring the terminal back":"Open in a window",children:o.jsx("span",{className:"material-symbols-outlined",children:l?"dock_to_right":"open_in_new"})})]})]}),l?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"slide-terminal-placeholder",children:"Terminal opened in a separate window."}),f?tt.createPortal(b,f):null]}):b]})}const gn=u.createContext(1/0),Mr=()=>u.useContext(gn);function Dr({node:e,children:t}){const n=Mr(),s=Number(e?.properties?.dataFragmentIndex??0)<n;return o.jsx("div",{className:"deck-fragment"+(s?" revealed":""),"aria-hidden":!s,children:t})}const Or=["blue","green","red","amber","neutral"];function st(e,t="blue"){return`deck-accent-${Or.includes(e)?e:t}`}function Ur({node:e,children:t}){const{value:n,label:a,accent:s}=e?.properties??{};return o.jsxs("div",{className:`deck-stat ${st(s)}`,children:[a&&o.jsx("div",{className:"deck-stat-label",children:a}),o.jsx("div",{className:"deck-stat-value",children:n}),o.jsx("div",{className:"deck-stat-desc",children:t})]})}function Fr({node:e,children:t}){const{label:n,accent:a,variant:s}=e?.properties??{},r=["rule","fill","outline"].includes(s)?s:"rule";return o.jsxs("div",{className:`deck-card deck-card--${r} ${st(a,r==="fill"?"neutral":"blue")}`,children:[n&&o.jsx("div",{className:"deck-card-label",children:n}),o.jsx("div",{className:"deck-card-body",children:t})]})}function Br({node:e,children:t}){const{accent:n}=e?.properties??{};return o.jsx("span",{className:`deck-tag ${st(n,"neutral")}`,children:t})}const Ue={terminal:Ar,fragment:Dr,stat:Ur,card:Fr,tag:Br};function rt(e){return!e||typeof e.closest!="function"?!1:e.isContentEditable||e.matches("input, textarea, select")?!0:!!e.closest(".mock-term, .slide-terminal")}function yn(e,{next:t,previous:n,goTo:a,total:s}){if(e.metaKey||e.ctrlKey||e.altKey||rt(e.target))return!1;switch(e.key){case"ArrowRight":case"PageDown":case" ":return e.preventDefault(),t(),!0;case"ArrowLeft":case"PageUp":return e.preventDefault(),n(),!0;case"Home":return e.preventDefault(),a(0),!0;case"End":return e.preventDefault(),a(s-1),!0;default:return!1}}function Wr({onClose:e}){const t=Q(),n=nt({open:!0,title:"Speaker notes",name:"sbxlab-speaker-notes",features:"width=720,height=800,menubar=no,toolbar=no,location=no",onBlocked:e,onClosed:e}),{next:a,previous:s,goTo:r,total:i}=t;if(u.useEffect(()=>{const c=n?.ownerDocument?.defaultView;if(!c)return;const d=f=>{yn(f,{next:a,previous:s,goTo:r,total:i})||f.key==="Escape"&&(f.preventDefault(),e())};return c.addEventListener("keydown",d),()=>c.removeEventListener("keydown",d)},[n,a,s,r,i,e]),!n)return null;const l=t.slides[t.index+1];return tt.createPortal(o.jsxs("div",{className:"notes",children:[o.jsxs("header",{className:"notes-header",children:[o.jsxs("span",{className:"notes-position",children:["Slide ",t.index+1," of ",t.total]}),o.jsx(Hr,{})]}),o.jsxs("section",{className:"notes-current",children:[o.jsx("h2",{className:"notes-label",children:"Notes"}),t.notes?o.jsx("div",{className:"notes-body",children:o.jsx(ye,{baseUrl:t.current?.baseUrl,runButtons:"terminal-only",components:Ue,children:t.notes})}):o.jsxs("p",{className:"notes-empty",children:["No notes for this slide. Add a ",o.jsx("code",{children:"Note:"})," line to its markdown."]})]}),o.jsxs("section",{className:"notes-next",children:[o.jsx("h2",{className:"notes-label",children:"Up next"}),l?o.jsx("div",{className:"notes-preview",children:o.jsx(ye,{baseUrl:l.baseUrl,runButtons:"terminal-only",components:Ue,children:l.content})}):o.jsx("p",{className:"notes-empty",children:"End of the deck."})]}),o.jsxs("footer",{className:"notes-footer",children:[o.jsx("button",{type:"button",className:"notes-btn",onClick:t.previous,children:"← Previous"}),o.jsx("button",{type:"button",className:"notes-btn",onClick:t.next,children:"Next →"})]}),o.jsx("p",{className:"notes-hint",children:"The arrow keys work in this window too — the deck follows."})]}),n)}function Hr(){const[e,t]=u.useState(()=>Date.now()),[n,a]=u.useState(()=>Date.now());u.useEffect(()=>{const c=setInterval(()=>a(Date.now()),1e3);return()=>clearInterval(c)},[]);const s=u.useCallback(()=>{const c=Date.now();t(c),a(c)},[]),r=Math.floor((n-e)/1e3),i=String(Math.floor(r/60)).padStart(2,"0"),l=String(r%60).padStart(2,"0");return o.jsxs("button",{type:"button",className:"notes-timer",onClick:s,title:"Click to reset",children:[i,":",l]})}class bn extends u.Component{state={error:null};static getDerivedStateFromError(t){return{error:t}}componentDidCatch(t,n){console.error("Slide failed to render",t,n)}render(){const{error:t}=this.state;return t?o.jsxs("div",{className:"deck-slide-error",role:"alert",children:[o.jsx("p",{className:"deck-slide-error-title",children:"This slide could not be rendered"}),o.jsx("p",{className:"deck-slide-error-message",children:t.message||String(t)}),o.jsx("p",{className:"deck-slide-error-hint",children:"Swipe or press → to continue."})]}):this.props.children}}const zr=44,Kr=.8,Vr=1e3,qr=700;function Xr({dx:e,dy:t,dt:n}){if(!(n>=0)||n>Vr)return null;const a=Math.abs(e);return a<zr||Math.abs(t)>a*Kr?null:e<0?"next":"previous"}function Yr(e,t){let n=e instanceof Element?e:null;for(;n&&n!==t.parentElement;){if(n.scrollWidth-n.clientWidth>2){const a=getComputedStyle(n).overflowX;if(a==="auto"||a==="scroll")return!0}n=n.parentElement}return!1}function Jr(e,{next:t,previous:n}){const a=u.useRef(null),s=u.useRef(!1),r=u.useRef(0);return u.useEffect(()=>{if(!e)return;const i=f=>{if(a.current=null,f.touches.length!==1)return;const m=f.target;if(rt(m)||Yr(m,e))return;const h=f.touches[0];a.current={x:h.clientX,y:h.clientY,time:f.timeStamp,dx:0,dy:0}},l=f=>{const m=a.current;if(!m)return;if(f.touches.length!==1){a.current=null;return}const h=f.touches[0];m.dx=h.clientX-m.x,m.dy=h.clientY-m.y},c=f=>{const m=a.current;if(a.current=null,!m||window.getSelection()?.toString())return;const h=f.changedTouches?.[0],p=Xr({dx:h?h.clientX-m.x:m.dx,dy:h?h.clientY-m.y:m.dy,dt:f.timeStamp-m.time});p&&(s.current=!0,clearTimeout(r.current),r.current=setTimeout(()=>{s.current=!1},qr),p==="next"?t():n())},d=()=>{a.current=null};return e.addEventListener("touchstart",i,{passive:!0}),e.addEventListener("touchmove",l,{passive:!0}),e.addEventListener("touchend",c,{passive:!0}),e.addEventListener("touchcancel",d,{passive:!0}),()=>{e.removeEventListener("touchstart",i),e.removeEventListener("touchmove",l),e.removeEventListener("touchend",c),e.removeEventListener("touchcancel",d)}},[e,t,n]),u.useEffect(()=>()=>clearTimeout(r.current),[]),u.useCallback(()=>s.current,[])}function Gr(){const e=ee(),t=ne(),n=Q(),[a,s]=u.useState(!1),[r,i]=u.useState(!1),[l,c]=u.useState(null),{next:d,previous:f,goTo:m,index:h,total:p,current:b}=n,v=Jr(l,{next:d,previous:f});u.useEffect(()=>{const x=y=>{if(!yn(y,{next:d,previous:f,goTo:m,total:p})&&!(y.metaKey||y.ctrlKey||y.altKey)&&!rt(y.target))switch(y.key){case"f":y.preventDefault(),wt(l);break;case"s":y.preventDefault(),s(_=>!_);break;case"p":y.preventDefault(),i(_=>!_);break;case"Escape":r&&(y.preventDefault(),i(!1));break}};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[d,f,m,p,r,l]);const g=u.useCallback(x=>{x.target.closest("a, button, input, .mock-term, .slide-terminal")||window.getSelection()?.toString()||v()||d()},[d,v]);if(!b)return o.jsxs("div",{className:"deck deck-empty",children:[o.jsx("p",{children:"This deck has no slides yet."}),o.jsxs("p",{className:"deck-empty-hint",children:["Add a markdown file under ",o.jsx("code",{children:"slides:"})," in its"," ",o.jsx("code",{children:"labspace.yaml"}),", splitting slides with a ",o.jsx("code",{children:"---"})," ","line."]})]});const w=(t.labs?.length??0)>1;return o.jsxs("div",{className:"deck"+(r?" deck--presenting":""),children:[r&&o.jsx(Qr,{}),o.jsx("div",{className:"deck-stage",ref:c,onClick:g,children:o.jsxs("article",{className:`deck-canvas deck-canvas--${n.layout} deck-canvas--${n.theme}`,children:[o.jsx(xn,{}),o.jsx("div",{className:"deck-frame",children:o.jsxs(gn.Provider,{value:n.fragment,children:[o.jsx(xe,{position:"top"}),o.jsx("div",{className:"deck-body",children:o.jsx(bn,{children:o.jsx(vn,{})})}),o.jsx(xe,{position:"bottom"})]})})]},b.id)}),o.jsxs("footer",{className:"deck-chrome",children:[o.jsxs("div",{className:"deck-chrome-left",children:[w&&o.jsx(X,{to:"/",className:"deck-btn",title:"Back to all material",children:o.jsx("span",{className:"material-symbols-outlined",children:"grid_view"})}),o.jsx("span",{className:"deck-title",children:e.title})]}),o.jsxs("div",{className:"deck-chrome-center",children:[o.jsx("button",{type:"button",className:"deck-btn",onClick:f,disabled:n.isFirst&&n.fragment===0,"aria-label":"Previous slide",children:o.jsx("span",{className:"material-symbols-outlined",children:"chevron_left"})}),o.jsxs("span",{className:"deck-counter","aria-live":"polite",children:[h+1," / ",p]}),o.jsx("button",{type:"button",className:"deck-btn",onClick:d,disabled:n.isLast&&n.fragment===n.fragmentCount,"aria-label":"Next slide",children:o.jsx("span",{className:"material-symbols-outlined",children:"chevron_right"})})]}),o.jsxs("div",{className:"deck-chrome-right",children:[o.jsx("button",{type:"button",className:"deck-btn",onClick:()=>i(!0),title:"Present in this window — hides this bar (p)",children:o.jsx("span",{className:"material-symbols-outlined",children:"play_arrow"})}),o.jsx("button",{type:"button",className:"deck-btn"+(a?" active":""),onClick:()=>s(x=>!x),title:"Speaker notes (s)","aria-pressed":a,children:o.jsx("span",{className:"material-symbols-outlined",children:"speaker_notes"})}),o.jsx("button",{type:"button",className:"deck-btn",onClick:()=>wt(l),title:"Fullscreen (f)",children:o.jsx("span",{className:"material-symbols-outlined",children:"fullscreen"})})]}),o.jsx("div",{className:"deck-progress",role:"progressbar","aria-valuenow":h+1,"aria-valuemin":1,"aria-valuemax":p,children:o.jsx("div",{className:"deck-progress-bar",style:{width:`${(h+1)/p*100}%`}})})]}),a&&o.jsx(Wr,{onClose:()=>s(!1)})]})}function xn(){const{layout:e,image:t}=Q();return e!=="image"||!t?null:o.jsx("img",{className:"deck-image-bleed",src:t.src,alt:t.alt})}function vn(){const{layout:e,regions:t,current:n,columns:a}=Q(),s=n?.baseUrl,r=(i,l,c)=>o.jsx("div",{className:c,children:o.jsx(ye,{baseUrl:s,runButtons:"terminal-only",components:Ue,children:i})},l);if(e==="split"&&t.length>1){const i=t.length>2,l=i?t[0]:null,c=i?t.slice(1):t,d=a&&a.length===c.length?a.map(f=>`minmax(0, ${f}fr)`).join(" "):null;return o.jsxs(o.Fragment,{children:[l&&r(l,"header","deck-region deck-region--header"),o.jsx("div",{className:"deck-columns",style:{"--deck-columns":c.length,...d?{"--deck-column-tracks":d}:{}},children:c.map((f,m)=>r(f,m,"deck-region"))})]})}if(e==="image"){const i=t.join(`

`).trim();return i?r(i,"only","deck-region deck-region--overlay"):null}return r(t.join(`

`),"only","deck-region")}function xe({position:e}){const{chrome:t,index:n,total:a,layout:s}=Q();if(!t.showChrome)return null;if(e==="top")return!t.logo&&!t.eyebrow?null:o.jsxs("header",{className:"deck-topbar",children:[t.logo?o.jsx("img",{className:"deck-logo",src:t.logo,alt:""}):o.jsx("span",{}),t.eyebrow&&o.jsx("span",{className:"deck-eyebrow",children:t.eyebrow})]});const r=s==="title"&&t.byline?t.byline:t.source;return o.jsxs("footer",{className:"deck-footer",children:[o.jsx("span",{className:"deck-source",children:r}),o.jsxs("span",{className:"deck-pagenum",children:[String(n+1).padStart(2,"0")," / ",String(a).padStart(2,"0")]})]})}function Qr(){const[e,t]=u.useState(!0);return u.useEffect(()=>{const n=setTimeout(()=>t(!1),2600);return()=>clearTimeout(n)},[]),e?o.jsxs("div",{className:"deck-present-hint",role:"status",children:["Presenting — press ",o.jsx("kbd",{children:"Esc"})," to show the toolbar again"]}):null}function wt(e){const t=e||document.documentElement;document.fullscreenElement?document.exitFullscreen?.():t.requestFullscreen?.()}function Zr({children:e}){const t=Q(),{completeLab:n}=Pn();return u.useEffect(()=>{t?.isLast&&n()},[t?.isLast,n]),e}function eo({children:e}){const t=Q(),n=hn();return o.jsx(In,{analytics:n,positionId:t?.current?.id,children:o.jsx(Zr,{children:e})})}function to(){return o.jsxs(o.Fragment,{children:[o.jsx(Ze,{children:o.jsx(It,{children:o.jsx(Pt,{children:o.jsx($r,{children:o.jsx(eo,{children:o.jsx(Gr,{})})})})})}),o.jsx(Qe,{position:"bottom-right",theme:"dark"})]})}function Fe(){const{labId:e}=we(),t=ne();return t.status==="loading"?o.jsxs("div",{className:"loading text-center mt-5 w-100",children:[o.jsx(ke,{}),o.jsx("p",{children:"Loading…"})]}):(e?t.getLab(e):t.labs?.length===1?t.labs[0]:null)?.kind==="slides"?o.jsx(to,{}):o.jsx(Lr,{})}function no(){const e=ee(),{variables:t}=Be(),[n,a]=u.useState(2),s=u.useMemo(()=>(e.sections||[]).flatMap(l=>l.slides||[]),[e]),r=s.length,i=u.useMemo(()=>{const l=[];for(let c=0;c<s.length;c+=n)l.push(s.slice(c,c+n));return l},[s,n]);return o.jsxs("div",{className:"deck-export",children:[o.jsxs("div",{className:"deck-export-controls no-print",children:[o.jsxs("span",{children:[e.title," — Print View"]}),o.jsx("div",{className:"deck-export-perpage",role:"group","aria-label":"Slides per page",children:[1,2].map(l=>o.jsxs("button",{type:"button",className:n===l?"active":"",onClick:()=>a(l),children:[l," per page"]},l))})]}),i.map((l,c)=>o.jsx("div",{className:`deck-export-page deck-export-page--${l.length}`,children:l.map((d,f)=>o.jsx(ao,{slide:d,index:c*n+f,total:r,workshop:e,variables:t},d.id))},l[0]?.id??c))]})}function ao({slide:e,index:t,total:n,workshop:a,variables:s}){const r=pn(e,{workshop:a,variables:s}),{layout:i,theme:l}=r,c={...r,current:e,index:t,total:n,fragment:1/0,fragmentCount:0};return o.jsx("div",{className:"deck-export-slide",children:o.jsx(at.Provider,{value:c,children:o.jsxs("article",{className:`deck-canvas deck-canvas--${i} deck-canvas--${l}`,children:[o.jsx(xn,{}),o.jsxs("div",{className:"deck-frame",children:[o.jsx(xe,{position:"top"}),o.jsx("div",{className:"deck-body",children:o.jsx(bn,{children:o.jsx(vn,{})})}),o.jsx(xe,{position:"bottom"})]})]})})})}function so(){const e=ee(),{variables:t}=Be();return u.useEffect(()=>{e&&(document.title=`${e.title} — Print View`)},[e]),e.kind==="slides"?o.jsx(no,{}):o.jsxs("div",{className:"export-view p-5",children:[o.jsxs("header",{className:"export-header mb-4",children:[o.jsx("h1",{children:e.title}),e.subtitle&&o.jsx("p",{className:"lead",children:e.subtitle})]}),e.sections.map(n=>o.jsx("section",{id:n.id,className:"export-section mb-5",children:o.jsx(ye,{baseUrl:n.baseUrl,children:ge(n.contentRaw,t)})},n.id))]})}function _t(){return o.jsxs(o.Fragment,{children:[o.jsx(Ze,{printMode:!0,children:o.jsx(It,{children:o.jsx(Pt,{children:o.jsx($n,{children:o.jsx(so,{})})})})}),o.jsx(Qe,{position:"bottom-right",theme:"dark"})]})}function ro(e){return An(e,{parseSlides:fn})}const kt=e=>`simspace:stats-token:${e}`,Et="simspace:stats-interval",oo=15e3,Tt=[{label:"Every 5s",value:5e3},{label:"Every 10s",value:1e4},{label:"Every 15s",value:15e3},{label:"Every 30s",value:3e4},{label:"Every 60s",value:6e4},{label:"Off",value:0}],he=36e5,jt="simspace:stats-window",io=0,Ct=[{label:"Last 3 hours",value:3*he},{label:"Last day",value:24*he},{label:"Last week",value:168*he},{label:"Last month",value:720*he},{label:"All time",value:0}];function Nt(e,t,n){let a;try{a=localStorage.getItem(e)}catch{return n}if(a===null)return n;const s=Number(a);return t.some(r=>r.value===s)?s:n}function lo({lab:e}){const t=e.tracking.endpoint.replace(/\/+$/,""),n=e.tracking.labId,[a,s]=u.useState(()=>sessionStorage.getItem(kt(t))||""),[r,i]=u.useState(""),[l,c]=u.useState(null),[d,f]=u.useState(null),[m,h]=u.useState("idle"),[p,b]=u.useState(""),[v,g]=u.useState(null),[w,x]=u.useState(()=>Nt(Et,Tt,oo)),[y,_]=u.useState(()=>Nt(jt,Ct,io)),T=u.useRef(y),N=u.useCallback(E=>{x(E);try{localStorage.setItem(Et,String(E))}catch{}},[]);u.useEffect(()=>{document.title=`${e.title} — Insights`},[e.title]),u.useEffect(()=>{let E=!1;return ro(e.labspaceUrl).then(D=>!E&&f(D)).catch(()=>{}),()=>{E=!0}},[e.labspaceUrl]);const k=u.useCallback(async(E,{silent:D=!1}={})=>{if(E){D||(h("loading"),b(""));try{const A=T.current?`&sinceMs=${T.current}`:"",O=await fetch(`${t}/stats?labId=${encodeURIComponent(n)}${A}`,{headers:{Authorization:`Bearer ${E}`}});if(!O.ok){if(D)return;h("error"),O.status===401?b("That token was rejected. Check it and try again."):O.status===404?b("This backend has stats disabled (no STATS_TOKEN configured on the server)."):b(`Request failed (HTTP ${O.status}).`);return}c(await O.json()),g(new Date),D||(h("ready"),sessionStorage.setItem(kt(t),E),s(E))}catch(A){if(D)return;h("error"),b(`Could not reach the backend: ${A.message}`)}}},[t,n]),j=u.useCallback(E=>{T.current=E,_(E);try{localStorage.setItem(jt,String(E))}catch{}a&&k(a,{silent:!0})},[a,k]);u.useEffect(()=>{a&&k(a)},[a,k]),u.useEffect(()=>{if(m!=="ready"||!a||!w)return;const E=setInterval(()=>k(a,{silent:!0}),w);return()=>clearInterval(E)},[m,a,k,w]);const S=u.useMemo(()=>{if(!l)return null;const E=d?.sections||[],D=new Map((l.steps||[]).map(P=>[P.stepId,P])),A=new Map((l.sections||[]).map(P=>[P.sectionId,P])),O=[];for(const P of E)for(const fe of P.steps||[])O.push({id:fe.id,title:fe.title||fe.id,value:D.get(fe.id)?.distinctSessions||0});if(!O.length)for(const P of l.steps||[])O.push({id:P.stepId,title:P.stepId,value:P.distinctSessions});const ae=[{id:"__start",title:"Started the lab",value:l.starts,kind:"anchor"},...O.map(P=>({...P,kind:"step"})),{id:"__complete",title:"Completed the lab",value:l.completions,kind:"goal"}],Z=(E.length?E.map(P=>({id:P.id,title:P.title,value:A.get(P.id)?.distinctSessions||0})):(l.sections||[]).map(P=>({id:P.sectionId,title:P.sectionId,value:P.distinctSessions}))).filter(Boolean),_n=l.starts?Math.round(l.completions/l.starts*100):0;return{funnel:ae,sectionRows:Z,rate:_n}},[l,d]),R=o.jsxs(X,{to:"/",className:"insights-back",children:[o.jsx("span",{className:"material-symbols-outlined",children:"arrow_back"}),"All labs"]});if(m!=="ready")return o.jsxs("div",{className:"insights",children:[o.jsxs("header",{className:"insights-header",children:[R,o.jsxs("h1",{className:"insights-title",children:[e.title," — Insights"]}),o.jsx("p",{className:"insights-subtitle",children:"Instructor view. Cumulative completion data for this lab — never shown to learners inside the lab."})]}),o.jsxs("form",{className:"insights-gate",onSubmit:E=>{E.preventDefault(),k(r.trim())},children:[o.jsx("label",{htmlFor:"stats-token",className:"insights-gate-label",children:"Instructor token"}),o.jsxs("div",{className:"insights-gate-row",children:[o.jsx("input",{id:"stats-token",type:"password",className:"insights-gate-input",placeholder:"Enter the backend's STATS_TOKEN",value:r,onChange:E=>i(E.target.value),autoFocus:!0}),o.jsx("button",{type:"submit",className:"insights-gate-btn",disabled:m==="loading"||!r.trim(),children:m==="loading"?"Loading…":"View insights"})]}),m==="error"&&o.jsx("p",{className:"insights-error",children:p}),o.jsxs("p",{className:"insights-gate-hint",children:["The token is set as ",o.jsx("code",{children:"STATS_TOKEN"})," on the pulse backend and is kept only in this tab."]})]})]});const $=Math.max(1,...S.funnel.map(E=>E.value)),U=Math.max(1,...S.sectionRows.map(E=>E.value));return o.jsxs("div",{className:"insights",children:[o.jsxs("header",{className:"insights-header",children:[R,o.jsxs("h1",{className:"insights-title",children:[e.title," — Insights"]}),o.jsxs("p",{className:"insights-subtitle",children:["Instructor view · lab id ",o.jsx("code",{children:n})]}),o.jsxs("label",{className:"insights-window",children:[o.jsx("span",{className:"insights-window-label",children:"Showing"}),o.jsx("select",{value:y,onChange:E=>j(Number(E.target.value)),children:Ct.map(E=>o.jsx("option",{value:E.value,children:E.label},E.value))})]})]}),o.jsxs("div",{className:"insights-tiles",children:[o.jsx(Ie,{label:"Started",value:l.starts}),o.jsx(Ie,{label:"Completed",value:l.completions}),o.jsx(Ie,{label:"Completion rate",value:`${S.rate}%`})]}),o.jsxs("section",{className:"insights-card",children:[o.jsxs("div",{className:"insights-card-head",children:[o.jsx("h2",{className:"insights-card-title",children:"Progress funnel"}),o.jsxs("div",{className:"insights-live",children:[o.jsxs("span",{className:"insights-live-badge"+(w?"":" is-off"),title:w?"Auto-refreshing":"Auto-refresh off",children:[o.jsx("span",{className:"insights-live-dot"}),w?"Live":"Paused"]}),v&&o.jsxs("span",{className:"insights-updated",children:["updated ",v.toLocaleTimeString()]}),o.jsxs("label",{className:"insights-interval",children:[o.jsx("span",{className:"visually-hidden",children:"Refresh interval"}),o.jsx("select",{value:w,onChange:E=>N(Number(E.target.value)),children:Tt.map(E=>o.jsx("option",{value:E.value,children:E.label},E.value))})]}),o.jsx("button",{type:"button",className:"insights-refresh",onClick:()=>k(a,{silent:!0}),title:"Refresh now",children:o.jsx("span",{className:"material-symbols-outlined",children:"refresh"})})]})]}),o.jsxs("p",{className:"insights-card-note",children:["Distinct learners reaching each milestone, in lab order. Where the bars narrow is where people drop off.",y>0&&o.jsxs(o.Fragment,{children:[" ","Counts activity within the selected window, so someone who started earlier but acted recently can appear at a later step than an earlier one."]})]}),o.jsx(Rt,{rows:S.funnel,max:$,variant:"funnel"})]}),S.sectionRows.length>0&&o.jsxs("section",{className:"insights-card",children:[o.jsx("h2",{className:"insights-card-title",children:"Section reach"}),o.jsx("p",{className:"insights-card-note",children:"Distinct learners who viewed each section."}),o.jsx(Rt,{rows:S.sectionRows,max:U,variant:"section"})]}),o.jsxs("details",{className:"insights-raw",children:[o.jsx("summary",{children:"Raw data"}),o.jsx("pre",{children:JSON.stringify(l,null,2)})]})]})}function Ie({label:e,value:t}){return o.jsxs("div",{className:"insights-tile",children:[o.jsx("span",{className:"insights-tile-value",children:t}),o.jsx("span",{className:"insights-tile-label",children:e})]})}function Rt({rows:e,max:t,variant:n}){return o.jsx("ul",{className:`insights-bars insights-bars--${n}`,children:e.map(a=>{const s=Math.round(a.value/t*100);return o.jsxs("li",{className:"insights-bar"+(a.kind?` is-${a.kind}`:""),"aria-label":`${a.title}: ${a.value}`,children:[o.jsx("span",{className:"insights-bar-label",title:a.title,children:a.title}),o.jsx("span",{className:"insights-bar-track",children:o.jsx("span",{className:"insights-bar-fill",style:{width:`${Math.max(s,a.value>0?2:0)}%`}})}),o.jsx("span",{className:"insights-bar-value",children:a.value})]},a.id)})})}function St(){const{labId:e}=we(),t=ne(),n=et();if(t.status==="loading"||n.status==="loading")return o.jsxs("div",{className:"loading text-center mt-5 w-100",children:[o.jsx(ke,{}),o.jsx("p",{children:"Loading…"})]});const a=t.labs||[],s=e?t.getLab(e):a.length===1?a[0]:null;if(!s)return o.jsxs("div",{className:"loading text-center mt-5 w-100",children:[o.jsx("h1",{className:"h4",children:"Lab not found"}),o.jsxs("p",{className:"text-secondary",children:["No lab matched this URL. ",o.jsx(X,{to:"/",children:"Back to all labs"}),"."]})]});const r=We(n.tracking,s.tracking,s.id);return r?.endpoint?o.jsx(lo,{lab:{...s,tracking:r}}):o.jsxs("div",{className:"loading text-center mt-5 w-100",children:[o.jsx("h1",{className:"h4",children:"Insights not available"}),o.jsxs("p",{className:"text-secondary",children:["“",s.title,"” has no tracking backend configured, so there is nothing to report. ",o.jsx(X,{to:"/",children:"Back to all labs"}),"."]})]})}function co({tracking:e}){const[t,n]=u.useState(null);return u.useEffect(()=>{if(!e?.endpoint||!e?.labId)return;let a=!1;const s=`${e.endpoint.replace(/\/+$/,"")}/completed?labId=${encodeURIComponent(e.labId)}`;return fetch(s).then(r=>r.ok?r.json():null).then(r=>{!a&&r&&typeof r.completed=="number"&&n(r.completed)}).catch(()=>{}),()=>{a=!0}},[e]),!t||t<1?null:o.jsxs("span",{className:"catalog-card-completed",children:[o.jsx("span",{className:"material-symbols-outlined",children:"group"}),"Completed by ",t," ",t===1?"person":"people"]})}function uo({labs:e}){const t=et(),n=t?.title||"Labspace",a=e.some(l=>l.kind==="slides"),s=e.some(l=>l.kind!=="slides"),r=a&&s?"Start here":a?"Choose a deck":"Choose a lab",i=a&&s?"Slides and hands-on labs. Everything runs right in your browser — no setup required.":a?"Pick a deck below. Everything runs right in your browser — no setup required.":"Pick a hands-on lab below. Everything runs right in your browser — no setup required.";return u.useEffect(()=>{document.title=`${n} — ${r}`},[n,r]),o.jsxs("div",{className:"catalog",children:[o.jsxs("header",{className:"catalog-header",children:[o.jsxs("div",{className:"catalog-brand",children:[o.jsx("img",{src:"docker.svg",alt:"",className:"catalog-brand-logo"}),o.jsx("span",{className:"catalog-eyebrow",children:n})]}),o.jsx("h1",{className:"catalog-title",children:r}),o.jsx("p",{className:"catalog-subtitle",children:i})]}),o.jsx("ul",{className:"catalog-grid",children:e.map(l=>{const c=Mn(l.id),d=We(t?.tracking,l.tracking,l.id);return o.jsx("li",{children:o.jsxs(X,{to:`/labs/${l.id}`,className:"catalog-card",children:[o.jsx("span",{className:"catalog-card-icon material-symbols-outlined",children:l.icon}),o.jsxs("span",{className:"catalog-card-body",children:[o.jsx("span",{className:"catalog-card-title",children:l.title}),l.description&&o.jsx("span",{className:"catalog-card-desc",children:l.description}),(l.tags.length>0||l.estimatedMinutes!=null||c)&&o.jsxs("span",{className:"catalog-card-meta",children:[c&&o.jsxs("span",{className:"catalog-chip catalog-chip-done",children:[o.jsx("span",{className:"material-symbols-outlined",children:"check_circle"}),"Completed"]}),l.estimatedMinutes!=null&&o.jsxs("span",{className:"catalog-chip catalog-chip-time",children:[o.jsx("span",{className:"material-symbols-outlined",children:"schedule"}),"~",l.estimatedMinutes," min"]}),l.tags.map(f=>o.jsx("span",{className:"catalog-chip",children:f},f))]}),o.jsx(co,{tracking:d})]}),o.jsx("span",{className:"catalog-card-arrow material-symbols-outlined",children:"arrow_forward"})]})},l.id)})})]})}function Lt(){const e=ne();return e.status==="loading"?o.jsxs("div",{className:"loading text-center mt-5 w-100",children:[o.jsx(ke,{}),o.jsx("p",{children:"Loading labs..."})]}):e.hasCatalog?e.labs.length===1?o.jsx(Fe,{}):o.jsx(uo,{labs:e.labs}):o.jsxs("div",{className:"loading text-center mt-5 w-100",children:[o.jsx("h1",{className:"h4",children:"No labs found"}),o.jsxs("p",{className:"text-secondary",children:["Add a lab under ",o.jsx("code",{children:"labs/<id>/"})," (with a"," ",o.jsx("code",{children:"labspace.yaml"}),") and regenerate the catalog with"," ",o.jsx("code",{children:"npm run validate-lab"}),"."]})]})}function fo(){return o.jsx(ds,{children:o.jsx(vr,{children:o.jsx(dr,{children:o.jsxs(Fa,{children:[o.jsx(H,{path:"/",element:o.jsx(Lt,{})}),o.jsx(H,{path:"export",element:o.jsx(_t,{})}),o.jsx(H,{path:"insights",element:o.jsx(St,{})}),o.jsx(H,{path:"labs/:labId/export",element:o.jsx(_t,{})}),o.jsx(H,{path:"labs/:labId/insights",element:o.jsx(St,{})}),o.jsx(H,{path:"labs/:labId/:sectionId?",element:o.jsx(Fe,{})}),o.jsx(H,{path:":sectionId",element:o.jsx(Fe,{})}),o.jsx(H,{path:"*",element:o.jsx(Lt,{})})]})})})})}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js");const wn=window.matchMedia("(prefers-color-scheme: dark)");wn.matches&&document.getElementsByTagName("html")[0].setAttribute("data-bs-theme","dark");wn.addEventListener("change",e=>{e.matches?document.getElementsByTagName("html")[0].setAttribute("data-bs-theme","dark"):document.getElementsByTagName("html")[0].setAttribute("data-bs-theme","light")});Dn.createRoot(document.getElementById("root")).render(o.jsx(u.StrictMode,{children:o.jsx(fo,{})}));
