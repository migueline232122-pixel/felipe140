(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,66109,a=>{"use strict";let b,c;var d=a.i(43476),e=a.i(71645),f=a.i(75056),g=a.i(98903),h=a.i(19419),i=a.i(43257),j=a.i(31067),k=a.i(88014),l=a.i(90072),m=a.i(38408);let n=new l.cE,o=new l.cE,p=new l.cE,q=new l.wq;function r(a,b,c){let d=n.setFromMatrixPosition(a.matrixWorld);d.project(b);let e=c.width/2,f=c.height/2;return[d.x*e+e,-(d.y*f)+f]}let s=a=>1e-10>Math.abs(a)?0:a;function t(a,b,c=""){let d="matrix3d(";for(let c=0;16!==c;c++)d+=s(b[c]*a.elements[c])+(15!==c?",":")");return c+d}let u=(b=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],a=>t(a,b)),v=(c=a=>[1/a,1/a,1/a,1,-1/a,-1/a,-1/a,-1,1/a,1/a,1/a,1,1,1,1,1],(a,b)=>t(a,c(b),"translate(-50%,-50%)")),w=e.forwardRef(({children:a,eps:b=.001,style:c,className:d,prepend:f,center:h,fullscreen:i,portal:t,distanceFactor:w,sprite:x=!1,transform:y=!1,occlude:z,onOcclude:A,castShadow:B,receiveShadow:C,material:D,geometry:E,zIndexRange:F=[0x1000037,0],calculatePosition:G=r,as:H="div",wrapperClass:I,pointerEvents:J="auto",...K},L)=>{let{gl:M,camera:N,scene:O,size:P,raycaster:Q,events:R,viewport:S}=(0,m.f)(),[T]=e.useState(()=>document.createElement(H)),U=e.useRef(null),V=e.useRef(null),W=e.useRef(0),X=e.useRef([0,0]),Y=e.useRef(null),Z=e.useRef(null),$=(null==t?void 0:t.current)||R.connected||M.domElement.parentNode,_=e.useRef(null),aa=e.useRef(!1),ab=e.useMemo(()=>{var a;return z&&"blending"!==z||Array.isArray(z)&&z.length&&(a=z[0])&&"object"==typeof a&&"current"in a},[z]);e.useLayoutEffect(()=>{let a=M.domElement;z&&"blending"===z?(a.style.zIndex=`${Math.floor(F[0]/2)}`,a.style.position="absolute",a.style.pointerEvents="none"):(a.style.zIndex=null,a.style.position=null,a.style.pointerEvents=null)},[z]),e.useLayoutEffect(()=>{if(V.current){let a=U.current=k.createRoot(T);if(O.updateMatrixWorld(),y)T.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let a=G(V.current,N,P);T.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${a[0]}px,${a[1]}px,0);transform-origin:0 0;`}return $&&(f?$.prepend(T):$.appendChild(T)),()=>{$&&$.removeChild(T),a.unmount()}}},[$,y]),e.useLayoutEffect(()=>{I&&(T.className=I)},[I]);let ac=e.useMemo(()=>y?{position:"absolute",top:0,left:0,width:P.width,height:P.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:h?"translate3d(-50%,-50%,0)":"none",...i&&{top:-P.height/2,left:-P.width/2,width:P.width,height:P.height},...c},[c,h,i,P,y]),ad=e.useMemo(()=>({position:"absolute",pointerEvents:J}),[J]);e.useLayoutEffect(()=>{var b,f;aa.current=!1,y?null==(b=U.current)||b.render(e.createElement("div",{ref:Y,style:ac},e.createElement("div",{ref:Z,style:ad},e.createElement("div",{ref:L,className:d,style:c,children:a})))):null==(f=U.current)||f.render(e.createElement("div",{ref:L,style:ac,className:d,children:a}))});let ae=e.useRef(!0);(0,g.f)(a=>{if(V.current){N.updateMatrixWorld(),V.current.updateWorldMatrix(!0,!1);let a=y?X.current:G(V.current,N,P);if(y||Math.abs(W.current-N.zoom)>b||Math.abs(X.current[0]-a[0])>b||Math.abs(X.current[1]-a[1])>b){var c;let b,d,e,f,g=(c=V.current,b=n.setFromMatrixPosition(c.matrixWorld),d=o.setFromMatrixPosition(N.matrixWorld),e=b.sub(d),f=N.getWorldDirection(p),e.angleTo(f)>Math.PI/2),h=!1;ab&&(Array.isArray(z)?h=z.map(a=>a.current):"blending"!==z&&(h=[O]));let i=ae.current;h?ae.current=function(a,b,c,d){let e=n.setFromMatrixPosition(a.matrixWorld),f=e.clone();f.project(b),q.set(f.x,f.y),c.setFromCamera(q,b);let g=c.intersectObjects(d,!0);if(g.length){let a=g[0].distance;return e.distanceTo(c.ray.origin)<a}return!0}(V.current,N,Q,h)&&!g:ae.current=!g,i!==ae.current&&(A?A(!ae.current):T.style.display=ae.current?"block":"none");let j=Math.floor(F[0]/2),k=z?ab?[F[0],j]:[j-1,0]:F;if(T.style.zIndex=`${function(a,b,c){if(b instanceof l.zm||b instanceof l.Sc){let d=n.setFromMatrixPosition(a.matrixWorld),e=o.setFromMatrixPosition(b.matrixWorld),f=d.distanceTo(e),g=(c[1]-c[0])/(b.far-b.near),h=c[1]-g*b.far;return Math.round(g*f+h)}}(V.current,N,k)}`,y){let[a,b]=[P.width/2,P.height/2],c=N.projectionMatrix.elements[5]*b,{isOrthographicCamera:d,top:e,left:f,bottom:g,right:h}=N,i=u(N.matrixWorldInverse),j=d?`scale(${c})translate(${s(-(h+f)/2)}px,${s((e+g)/2)}px)`:`translateZ(${c}px)`,k=V.current.matrixWorld;x&&((k=N.matrixWorldInverse.clone().transpose().copyPosition(k).scale(V.current.scale)).elements[3]=k.elements[7]=k.elements[11]=0,k.elements[15]=1),T.style.width=P.width+"px",T.style.height=P.height+"px",T.style.perspective=d?"":`${c}px`,Y.current&&Z.current&&(Y.current.style.transform=`${j}${i}translate(${a}px,${b}px)`,Z.current.style.transform=v(k,1/((w||10)/400)))}else{let b=void 0===w?1:function(a,b){if(b instanceof l.Sc)return b.zoom;if(!(b instanceof l.zm))return 1;{let c=n.setFromMatrixPosition(a.matrixWorld),d=o.setFromMatrixPosition(b.matrixWorld);return 1/(2*Math.tan(b.fov*Math.PI/180/2)*c.distanceTo(d))}}(V.current,N)*w;T.style.transform=`translate3d(${a[0]}px,${a[1]}px,0) scale(${b})`}X.current=a,W.current=N.zoom}}if(!ab&&_.current&&!aa.current)if(y){if(Y.current){let a=Y.current.children[0];if(null!=a&&a.clientWidth&&null!=a&&a.clientHeight){let{isOrthographicCamera:b}=N;if(b||E)K.scale&&(Array.isArray(K.scale)?K.scale instanceof l.cE?_.current.scale.copy(K.scale.clone().divideScalar(1)):_.current.scale.set(1/K.scale[0],1/K.scale[1],1/K.scale[2]):_.current.scale.setScalar(1/K.scale));else{let b=(w||10)/400,c=a.clientWidth*b,d=a.clientHeight*b;_.current.scale.set(c,d,1)}aa.current=!0}}}else{let b=T.children[0];if(null!=b&&b.clientWidth&&null!=b&&b.clientHeight){let a=1/S.factor,c=b.clientWidth*a,d=b.clientHeight*a;_.current.scale.set(c,d,1),aa.current=!0}_.current.lookAt(a.camera.position)}});let af=e.useMemo(()=>({vertexShader:y?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[y]);return e.createElement("group",(0,j.f)({},K,{ref:V}),z&&!ab&&e.createElement("mesh",{castShadow:B,receiveShadow:C,ref:_},E||e.createElement("planeGeometry",null),D||e.createElement("shaderMaterial",{side:l.Vs,vertexShader:af.vertexShader,fragmentShader:af.fragmentShader})))});var x=a.i(48455),y=a.i(48823),z=l;let A=parseInt(l.Tu.replace(/\D+/g,""));class B extends z.Zg{constructor(a=new z.wq){super({uniforms:{inputBuffer:new z.MY(null),depthBuffer:new z.MY(null),resolution:new z.MY(new z.wq),texelSize:new z.MY(new z.wq),halfTexelSize:new z.MY(new z.wq),kernel:new z.MY(0),scale:new z.MY(1),cameraNear:new z.MY(0),cameraFar:new z.MY(1),minDepthThreshold:new z.MY(0),maxDepthThreshold:new z.MY(1),depthScale:new z.MY(0),depthToBlurRatioBias:new z.MY(.25)},fragmentShader:`#include <common>
        #include <dithering_pars_fragment>      
        uniform sampler2D inputBuffer;
        uniform sampler2D depthBuffer;
        uniform float cameraNear;
        uniform float cameraFar;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          float depthFactor = 0.0;
          
          #ifdef USE_DEPTH
            vec4 depth = texture2D(depthBuffer, vUv);
            depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
            depthFactor *= depthScale;
            depthFactor = max(0.0, min(1.0, depthFactor + 0.25));
          #endif
          
          vec4 sum = texture2D(inputBuffer, mix(vUv0, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv1, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv2, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv3, vUv, depthFactor));
          gl_FragColor = sum * 0.25 ;

          #include <dithering_fragment>
          #include <tonemapping_fragment>
          #include <${A>=154?"colorspace_fragment":"encodings_fragment"}>
        }`,vertexShader:`uniform vec2 texelSize;
        uniform vec2 halfTexelSize;
        uniform float kernel;
        uniform float scale;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          vec2 uv = position.xy * 0.5 + 0.5;
          vUv = uv;

          vec2 dUv = (texelSize * vec2(kernel) + halfTexelSize) * scale;
          vUv0 = vec2(uv.x - dUv.x, uv.y + dUv.y);
          vUv1 = vec2(uv.x + dUv.x, uv.y + dUv.y);
          vUv2 = vec2(uv.x + dUv.x, uv.y - dUv.y);
          vUv3 = vec2(uv.x - dUv.x, uv.y - dUv.y);

          gl_Position = vec4(position.xy, 1.0, 1.0);
        }`,blending:z.A1,depthWrite:!1,depthTest:!1}),this.toneMapped=!1,this.setTexelSize(a.x,a.y),this.kernel=new Float32Array([0,1,2,2,3])}setTexelSize(a,b){this.uniforms.texelSize.value.set(a,b),this.uniforms.halfTexelSize.value.set(a,b).multiplyScalar(.5)}setResolution(a){this.uniforms.resolution.value.copy(a)}}class C{constructor({gl:a,resolution:b,width:c=500,height:d=500,minDepthThreshold:e=0,maxDepthThreshold:f=1,depthScale:g=0,depthToBlurRatioBias:h=.25}){this.renderToScreen=!1,this.renderTargetA=new l.qL(b,b,{minFilter:l.VV,magFilter:l.VV,stencilBuffer:!1,depthBuffer:!1,type:l.HN}),this.renderTargetB=this.renderTargetA.clone(),this.convolutionMaterial=new B,this.convolutionMaterial.setTexelSize(1/c,1/d),this.convolutionMaterial.setResolution(new l.wq(c,d)),this.scene=new l.P6,this.camera=new l.VT,this.convolutionMaterial.uniforms.minDepthThreshold.value=e,this.convolutionMaterial.uniforms.maxDepthThreshold.value=f,this.convolutionMaterial.uniforms.depthScale.value=g,this.convolutionMaterial.uniforms.depthToBlurRatioBias.value=h,this.convolutionMaterial.defines.USE_DEPTH=g>0;let i=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),j=new Float32Array([0,0,2,0,0,2]),k=new l.ld;k.setAttribute("position",new l.f5(i,3)),k.setAttribute("uv",new l.f5(j,2)),this.screen=new l.kE(k,this.convolutionMaterial),this.screen.frustumCulled=!1,this.scene.add(this.screen)}render(a,b,c){let d,e,f,g=this.scene,h=this.camera,i=this.renderTargetA,j=this.renderTargetB,k=this.convolutionMaterial,l=k.uniforms;l.depthBuffer.value=b.depthTexture;let m=k.kernel,n=b;for(e=0,f=m.length-1;e<f;++e)d=(1&e)==0?i:j,l.kernel.value=m[e],l.inputBuffer.value=n.texture,a.setRenderTarget(d),a.render(g,h),n=d;l.kernel.value=m[e],l.inputBuffer.value=n.texture,a.setRenderTarget(this.renderToScreen?null:c),a.render(g,h)}}var D=l;class E extends D.aV{constructor(a={}){super(a),this._tDepth={value:null},this._distortionMap={value:null},this._tDiffuse={value:null},this._tDiffuseBlur={value:null},this._textureMatrix={value:null},this._hasBlur={value:!1},this._mirror={value:0},this._mixBlur={value:0},this._blurStrength={value:.5},this._minDepthThreshold={value:.9},this._maxDepthThreshold={value:1},this._depthScale={value:0},this._depthToBlurRatioBias={value:.25},this._distortion={value:1},this._mixContrast={value:1},this.setValues(a)}onBeforeCompile(a){var b;null!=(b=a.defines)&&b.USE_UV||(a.defines.USE_UV=""),a.uniforms.hasBlur=this._hasBlur,a.uniforms.tDiffuse=this._tDiffuse,a.uniforms.tDepth=this._tDepth,a.uniforms.distortionMap=this._distortionMap,a.uniforms.tDiffuseBlur=this._tDiffuseBlur,a.uniforms.textureMatrix=this._textureMatrix,a.uniforms.mirror=this._mirror,a.uniforms.mixBlur=this._mixBlur,a.uniforms.mixStrength=this._blurStrength,a.uniforms.minDepthThreshold=this._minDepthThreshold,a.uniforms.maxDepthThreshold=this._maxDepthThreshold,a.uniforms.depthScale=this._depthScale,a.uniforms.depthToBlurRatioBias=this._depthToBlurRatioBias,a.uniforms.distortion=this._distortion,a.uniforms.mixContrast=this._mixContrast,a.vertexShader=`
        uniform mat4 textureMatrix;
        varying vec4 my_vUv;
      ${a.vertexShader}`,a.vertexShader=a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        my_vUv = textureMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );`),a.fragmentShader=`
        uniform sampler2D tDiffuse;
        uniform sampler2D tDiffuseBlur;
        uniform sampler2D tDepth;
        uniform sampler2D distortionMap;
        uniform float distortion;
        uniform float cameraNear;
			  uniform float cameraFar;
        uniform bool hasBlur;
        uniform float mixBlur;
        uniform float mirror;
        uniform float mixStrength;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float mixContrast;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec4 my_vUv;
        ${a.fragmentShader}`,a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>

      float distortionFactor = 0.0;
      #ifdef USE_DISTORTION
        distortionFactor = texture2D(distortionMap, vUv).r * distortion;
      #endif

      vec4 new_vUv = my_vUv;
      new_vUv.x += distortionFactor;
      new_vUv.y += distortionFactor;

      vec4 base = texture2DProj(tDiffuse, new_vUv);
      vec4 blur = texture2DProj(tDiffuseBlur, new_vUv);

      vec4 merge = base;

      #ifdef USE_NORMALMAP
        vec2 normal_uv = vec2(0.0);
        vec4 normalColor = texture2D(normalMap, vUv * normalScale);
        vec3 my_normal = normalize( vec3( normalColor.r * 2.0 - 1.0, normalColor.b,  normalColor.g * 2.0 - 1.0 ) );
        vec3 coord = new_vUv.xyz / new_vUv.w;
        normal_uv = coord.xy + coord.z * my_normal.xz * 0.05;
        vec4 base_normal = texture2D(tDiffuse, normal_uv);
        vec4 blur_normal = texture2D(tDiffuseBlur, normal_uv);
        merge = base_normal;
        blur = blur_normal;
      #endif

      float depthFactor = 0.0001;
      float blurFactor = 0.0;

      #ifdef USE_DEPTH
        vec4 depth = texture2DProj(tDepth, new_vUv);
        depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
        depthFactor *= depthScale;
        depthFactor = max(0.0001, min(1.0, depthFactor));

        #ifdef USE_BLUR
          blur = blur * min(1.0, depthFactor + depthToBlurRatioBias);
          merge = merge * min(1.0, depthFactor + 0.5);
        #else
          merge = merge * depthFactor;
        #endif

      #endif

      float reflectorRoughnessFactor = roughness;
      #ifdef USE_ROUGHNESSMAP
        vec4 reflectorTexelRoughness = texture2D( roughnessMap, vUv );
        reflectorRoughnessFactor *= reflectorTexelRoughness.g;
      #endif

      #ifdef USE_BLUR
        blurFactor = min(1.0, mixBlur * reflectorRoughnessFactor);
        merge = mix(merge, blur, blurFactor);
      #endif

      vec4 newMerge = vec4(0.0, 0.0, 0.0, 1.0);
      newMerge.r = (merge.r - 0.5) * mixContrast + 0.5;
      newMerge.g = (merge.g - 0.5) * mixContrast + 0.5;
      newMerge.b = (merge.b - 0.5) * mixContrast + 0.5;

      diffuseColor.rgb = diffuseColor.rgb * ((1.0 - min(1.0, mirror)) + newMerge.rgb * mixStrength);
      `)}get tDiffuse(){return this._tDiffuse.value}set tDiffuse(a){this._tDiffuse.value=a}get tDepth(){return this._tDepth.value}set tDepth(a){this._tDepth.value=a}get distortionMap(){return this._distortionMap.value}set distortionMap(a){this._distortionMap.value=a}get tDiffuseBlur(){return this._tDiffuseBlur.value}set tDiffuseBlur(a){this._tDiffuseBlur.value=a}get textureMatrix(){return this._textureMatrix.value}set textureMatrix(a){this._textureMatrix.value=a}get hasBlur(){return this._hasBlur.value}set hasBlur(a){this._hasBlur.value=a}get mirror(){return this._mirror.value}set mirror(a){this._mirror.value=a}get mixBlur(){return this._mixBlur.value}set mixBlur(a){this._mixBlur.value=a}get mixStrength(){return this._blurStrength.value}set mixStrength(a){this._blurStrength.value=a}get minDepthThreshold(){return this._minDepthThreshold.value}set minDepthThreshold(a){this._minDepthThreshold.value=a}get maxDepthThreshold(){return this._maxDepthThreshold.value}set maxDepthThreshold(a){this._maxDepthThreshold.value=a}get depthScale(){return this._depthScale.value}set depthScale(a){this._depthScale.value=a}get depthToBlurRatioBias(){return this._depthToBlurRatioBias.value}set depthToBlurRatioBias(a){this._depthToBlurRatioBias.value=a}get distortion(){return this._distortion.value}set distortion(a){this._distortion.value=a}get mixContrast(){return this._mixContrast.value}set mixContrast(a){this._mixContrast.value=a}}let F=e.forwardRef(({mixBlur:a=0,mixStrength:b=1,resolution:c=256,blur:d=[0,0],minDepthThreshold:f=.9,maxDepthThreshold:h=1,depthScale:i=0,depthToBlurRatioBias:k=.25,mirror:n=0,distortion:o=1,mixContrast:p=1,distortionMap:q,reflectorOffset:r=0,...s},t)=>{(0,y.f)({MeshReflectorMaterialImpl:E});let u=(0,m.f)(({gl:a})=>a),v=(0,m.f)(({camera:a})=>a),w=(0,m.f)(({scene:a})=>a),x=(d=Array.isArray(d)?d:[d,d])[0]+d[1]>0,z=d[0],A=d[1],B=e.useRef(null);e.useImperativeHandle(t,()=>B.current,[]);let[D]=e.useState(()=>new l._m),[F]=e.useState(()=>new l.cE),[G]=e.useState(()=>new l.cE),[H]=e.useState(()=>new l.cE),[I]=e.useState(()=>new l.nd),[J]=e.useState(()=>new l.cE(0,0,-1)),[K]=e.useState(()=>new l.$i),[L]=e.useState(()=>new l.cE),[M]=e.useState(()=>new l.cE),[N]=e.useState(()=>new l.$i),[O]=e.useState(()=>new l.nd),[P]=e.useState(()=>new l.zm),Q=e.useCallback(()=>{var a;let b=B.current.parent||(null==(a=B.current)||null==(a=a.__r3f.parent)?void 0:a.object);if(!b||(G.setFromMatrixPosition(b.matrixWorld),H.setFromMatrixPosition(v.matrixWorld),I.extractRotation(b.matrixWorld),F.set(0,0,1),F.applyMatrix4(I),G.addScaledVector(F,r),L.subVectors(G,H),L.dot(F)>0))return;L.reflect(F).negate(),L.add(G),I.extractRotation(v.matrixWorld),J.set(0,0,-1),J.applyMatrix4(I),J.add(H),M.subVectors(G,J),M.reflect(F).negate(),M.add(G),P.position.copy(L),P.up.set(0,1,0),P.up.applyMatrix4(I),P.up.reflect(F),P.lookAt(M),P.far=v.far,P.updateMatrixWorld(),P.projectionMatrix.copy(v.projectionMatrix),O.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),O.multiply(P.projectionMatrix),O.multiply(P.matrixWorldInverse),O.multiply(b.matrixWorld),D.setFromNormalAndCoplanarPoint(F,G),D.applyMatrix4(P.matrixWorldInverse),K.set(D.normal.x,D.normal.y,D.normal.z,D.constant);let c=P.projectionMatrix;N.x=(Math.sign(K.x)+c.elements[8])/c.elements[0],N.y=(Math.sign(K.y)+c.elements[9])/c.elements[5],N.z=-1,N.w=(1+c.elements[10])/c.elements[14],K.multiplyScalar(2/K.dot(N)),c.elements[2]=K.x,c.elements[6]=K.y,c.elements[10]=K.z+1,c.elements[14]=K.w},[v,r]),[R,S,T,U]=e.useMemo(()=>{let d={minFilter:l.VV,magFilter:l.VV,type:l.HN},e=new l.qL(c,c,d);e.depthBuffer=!0,e.depthTexture=new l.ei(c,c),e.depthTexture.format=l.tF,e.depthTexture.type=l.Za;let g=new l.qL(c,c,d),j=new C({gl:u,resolution:c,width:z,height:A,minDepthThreshold:f,maxDepthThreshold:h,depthScale:i,depthToBlurRatioBias:k}),m={mirror:n,textureMatrix:O,mixBlur:a,tDiffuse:e.texture,tDepth:e.depthTexture,tDiffuseBlur:g.texture,hasBlur:x,mixStrength:b,minDepthThreshold:f,maxDepthThreshold:h,depthScale:i,depthToBlurRatioBias:k,distortion:o,distortionMap:q,mixContrast:p,"defines-USE_BLUR":x?"":void 0,"defines-USE_DEPTH":i>0?"":void 0,"defines-USE_DISTORTION":q?"":void 0};return[e,g,j,m]},[u,z,A,O,c,n,x,a,b,f,h,i,k,o,q,p]);return(0,g.f)(()=>{var a;let b=B.current.parent||(null==(a=B.current)||null==(a=a.__r3f.parent)?void 0:a.object);if(!b)return;b.visible=!1;let c=u.xr.enabled,d=u.shadowMap.autoUpdate;Q(),u.xr.enabled=!1,u.shadowMap.autoUpdate=!1,u.setRenderTarget(R),u.state.buffers.depth.setMask(!0),u.autoClear||u.clear(),u.render(w,P),x&&T.render(u,R,S),u.xr.enabled=c,u.shadowMap.autoUpdate=d,b.visible=!0,u.setRenderTarget(null)}),e.createElement("meshReflectorMaterialImpl",(0,j.f)({attach:"material",key:"key"+U["defines-USE_BLUR"]+U["defines-USE_DEPTH"]+U["defines-USE_DISTORTION"],ref:B},U,s))});var G=a.i(23490),H=a.i(83392),I=a.i(98379),J=a.i(8377),K=a.i(59405),L=a.i(29781);function M(){let a=(0,h.f)(G.f,H.P.moto,K.X),b=(0,e.useMemo)(()=>{let b=a.scene;b.updateMatrixWorld(!0);let c=new l.VQ().setFromObject(b),d=c.getCenter(new l.cE),e=4/c.getSize(new l.cE).x,f=new l.nd().makeScale(e,e,e).multiply(new l.nd().makeTranslation(-d.x,-d.y,-d.z)),g=a=>new l.Ox({side:l.Vs,...a}),h={color_0:g({color:"#1c1c1f",metalness:.85,roughness:.36}),color_10988977:g({color:"#b4b7bb",metalness:1,roughness:.3}),color_12561038:g({color:"#c08a3a",metalness:1,roughness:.24}),color_14077624:g({color:"#141416",roughness:.5}),color_15277357:g({color:"#d9b400",metalness:.85,roughness:.3}),color_2829873:g({color:"#18181a",metalness:.2,roughness:.72}),color_4634441:(0,L.q)(),color_6383466:g({color:"#8b8f95",metalness:1,roughness:.26})},i=[];return b.traverse(a=>{if(!a.isMesh)return;let b=a.material.name,c=(0,L.i)(a,f),d=c.getAttribute("position");if("color_2828838"===b){let a=[new l.VQ,new l.VQ],b=new l.cE;for(let c=0;c<d.count;c++)b.fromBufferAttribute(d,c),a[+(b.x>0)].expandByPoint(b);let c=function(){let a=document.createElement("canvas");a.width=4096,a.height=512;let b=a.getContext("2d");b.fillStyle="#1a1a1c",b.fillRect(0,0,4096,512);let c=(a,c,d)=>{b.fillStyle=d,b.fillRect(0,512*a,4096,(c-a)*512)};for(let a of(c(.27,.63,"#242426"),c(.34,.56,"#2c2c2e"),[.045,.06,.2,.215,.23,.67,.685,.7,.84,.855]))c(a,a+.004,"#39393c");for(let a=0;a<2600;a++){let c=.28+.6180339*a%1*.34,d=.7548776*a%1*4096,e=8+37*a%60;b.fillStyle=a%3?"rgba(70,70,73,.35)":"rgba(8,8,9,.55)",b.fillRect(d,512*c,e,1.4)}b.fillStyle="#6e6e72";let d=new Path2D(J.u);for(let a=0;a<6;a++)for(let[c,e]of[[.13,1],[.77,-1]])b.save(),b.translate(4096/6*(a+.5),512*c),b.scale(-.9,-.42*e),b.translate(-J.h.ancho/2,-50),b.fill(d,"evenodd"),b.restore();let e=new l.Nk(a);return e.colorSpace=l.nj,e.wrapS=l.FP,e.anisotropy=8,e}(),e=g({color:"#fff",map:c,bumpMap:c,bumpScale:1.6,roughness:.74});a.forEach((a,b)=>{let c=a.getCenter(new l.cE),d=function(a,b){let c=[],d=.76*a;for(let e=0;e<=28;e++){let f=-(.5*Math.PI)+e/28*Math.PI;c.push(new l.wq(d+(a-d)*Math.pow(Math.cos(f),.62),Math.sin(f)*b))}c.push(new l.wq(.985*d,.8*b),new l.wq(.985*d,-(.8*b)),c[0].clone());let e=new l.rj(c,120);return e.rotateX(Math.PI/2),e}(a.getSize(new l.cE).y/2*.955,b?.105:.135);d.translate(c.x,c.y,c.z),i.push({g:d,m:e})});return}if("color_16448250"===b){let a=new l.Xl,b=new l.Xl,e=[];for(let a=0;a<d.count;a++)e.push(d.getX(a));let f=(Math.min(...e)+Math.max(...e))/2+.2;for(let c=0;c<d.count;c++){let e=d.getX(c),g=d.getY(c),h=d.getZ(c);e>f?b.expandByPoint(new l.wq(h,g)):a.expandByPoint(new l.wq(e,g))}i.push({g:c,m:(0,L.O)({trasera:a,frontal:b,corte:f})});return}i.push({g:c,m:h[b]??h.color_0})}),i},[a]);return(0,d.jsx)(d.Fragment,{children:b.map((a,b)=>(0,d.jsx)("mesh",{geometry:a.g,material:a.m,castShadow:!0},b))})}function N({q:a}){let[b,c,f]=(0,h.f)(l.H5,[(0,H.E)("/tex/asfalto-n.jpg"),(0,H.E)("/tex/asfalto-r.jpg"),(0,H.E)("/tex/asfalto-d.jpg")]);return(0,e.useMemo)(()=>{[b,c,f].forEach(a=>{a.wrapS=a.wrapT=l.FP,a.repeat.set(9,9),a.anisotropy=8}),f.colorSpace=l.nj},[b,c,f]),(0,d.jsxs)("mesh",{"rotation-x":-Math.PI/2,"position-y":-1,receiveShadow:!0,children:[(0,d.jsx)("planeGeometry",{args:[22,22]}),a?(0,d.jsx)(F,{map:f,normalMap:b,roughnessMap:c,color:"#9a9a9e",mirror:.35,resolution:512,mixBlur:9,mixStrength:2.2,blur:[260,90],roughness:1,metalness:.1,depthScale:.6,minDepthThreshold:.3,maxDepthThreshold:1.3}):(0,d.jsx)("meshStandardMaterial",{map:f,normalMap:b,roughnessMap:c,color:"#9a9a9e"})]})}function O({res:a}){return(0,d.jsxs)(i.f,{resolution:a,frames:1,children:[(0,d.jsx)("color",{attach:"background",args:["#0d0d0f"]}),[-3.4,0,3.4].map(a=>(0,d.jsx)(x.f,{intensity:5,position:[a,5,1.2],"rotation-x":Math.PI/2,scale:[1.5,9,1]},a)),(0,d.jsx)(x.f,{intensity:3,position:[-7,1.8,3],"rotation-y":Math.PI/2.3,scale:[5,3,1]}),(0,d.jsx)(x.f,{intensity:3.4,position:[7,1.6,2],"rotation-y":-Math.PI/2,scale:[4,3.4,1]}),(0,d.jsx)(x.f,{intensity:4,color:"#dfe6f5",position:[0,2,-7],"rotation-y":Math.PI,scale:[12,1.4,1]}),(0,d.jsx)(x.f,{intensity:1.1,position:[0,.8,8],scale:[10,1.6,1]})]})}function P({activo:a,giro:b}){let c=(0,e.useRef)(new l.cE(0,-.05,0)),d=(0,e.useRef)(.42),f=(0,e.useRef)(0),h=(0,e.useMemo)(()=>new l.cE,[]),i=(0,e.useMemo)(()=>new l.cE,[]),j=(0,e.useRef)(new l.cE(2.4,.7,7)),k=(0,e.useRef)({x:0,y:0});return(0,g.f)(({camera:e,size:g,clock:l,scene:m},n)=>{let o=1-Math.exp(-(3.2*n)),p=H.r.find(b=>b.id===a),q=Math.max(1,1.62/(g.width/g.height)),r=b.current;if(p)h.set(...p.cam),i.set(...p.pos),h.sub(i).multiplyScalar(1+(q-1)*.35).add(i);else{let a=r.yaw+(r.tocado?0:.35*Math.sin(.22*l.elapsedTime));d.current+=(a-d.current)*o,f.current=5.7*(1+(q-1)*.4),h.set(Math.sin(d.current)*f.current,.62,Math.cos(d.current)*f.current),i.set(0,-.08,0)}j.current.lerp(h,p?o:1-Math.exp(-(6*n))),c.current.lerp(i,o),e.position.copy(j.current),e.lookAt(c.current);let s=m.fog,t=j.current.length();s&&(s.near=t+1.6,s.far=t+7);let u=g.width>900;k.current.x+=((u?p?.15:-.125:0)-k.current.x)*o,k.current.y+=((u?0:p?.2:-.04)-k.current.y)*o,e.setViewOffset(g.width,g.height,g.width*k.current.x,g.height*k.current.y,g.width,g.height)}),null}a.s(["default",0,function({activo:a,elegir:b,visible:c}){let g=(0,e.useMemo)(I.T,[]),h=(0,e.useRef)({yaw:"u">typeof innerWidth&&innerWidth<768?.72:.42,tocado:!1}),i=(0,e.useRef)(null);return(0,d.jsx)("div",{className:"moto-lienzo",style:{touchAction:"pan-y"},onPointerDown:b=>{a||(i.current=b.clientX,h.current.tocado=!0)},onPointerMove:a=>{null!==i.current&&(h.current.yaw-=(a.clientX-i.current)*.0075,i.current=a.clientX)},onPointerUp:()=>{i.current=null},onPointerLeave:()=>{i.current=null},onPointerCancel:()=>{i.current=null},children:(0,d.jsxs)(f.f,{shadows:g>0&&"percentage",dpr:[1,g?1.5:1.25],frameloop:c?"always":"never",camera:{fov:30,position:[2.4,.7,7],near:.1,far:40},gl:{antialias:!0},onCreated:({gl:a})=>{a.toneMapping=l.x8,a.toneMappingExposure=1.1},children:[(0,d.jsx)("color",{attach:"background",args:["#080808"]}),(0,d.jsx)("fog",{attach:"fog",args:["#080808",7.5,13]}),(0,d.jsxs)(e.Suspense,{fallback:null,children:[(0,d.jsx)(M,{}),(0,d.jsx)(N,{q:g}),(0,d.jsx)(O,{res:g?512:256}),H.r.map(c=>(0,d.jsx)(w,{position:c.pos,center:!0,zIndexRange:[5,0],children:(0,d.jsx)("button",{className:"punto"+(a===c.id?" on":""),style:{opacity:a&&a!==c.id?0:1,pointerEvents:a&&a!==c.id?"none":"auto"},onClick:()=>b(c.id),"aria-label":"Ver "+c.nombre,tabIndex:-1,children:(0,d.jsx)("i",{})})},c.id))]}),(0,d.jsx)("spotLight",{position:[-1.5,6,1.2],intensity:120,angle:.6,penumbra:1,castShadow:g>0,"shadow-mapSize":[1024,1024],"shadow-bias":-4e-4,"shadow-normalBias":.03}),(0,d.jsx)(P,{activo:a,giro:h})]})})}],66109)},82759,function(a){a.n(a.i(66109))}]);