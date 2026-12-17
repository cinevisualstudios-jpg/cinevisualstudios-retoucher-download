
window.__TAURI_INTERNALS__ = {
  metadata:{currentWindow:{label:'main'},currentWebview:{label:'main'}},
  transformCallback:(cb)=>{const id=Math.random();window['_'+id]=cb;return id;},
  invoke: async (cmd, args) => {
    const I=["https://images.unsplash.com/photo-1742442451705-b9f9849899b5?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1588433963304-7edb7af03908?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1634729108678-cc3457d01217?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1643216583837-f6d664d48eac?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1577947744466-acdebeff32d5?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1539640991685-70e124734a0f?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1617725145063-56958eadf557?auto=format&fit=crop&w=640&q=70", "https://images.unsplash.com/photo-1536567307162-551e460b7fc2?auto=format&fit=crop&w=640&q=70"];
    const style={id:'s1',name:'My wedding style',photo_count:1165,source_catalog:'x',created:'2026-12-17',accuracy:[['Exposure',0.6,0.21],['Highlights',20,8],['Shadows',14,5]],retouch_learned:[]};
    const cat='/Users/me/Pictures/Lightroom/Weddings.lrcat';
    if (cmd==='get_config') return {style:'s1',look:{uuid:'u',name:'Soft film',path:'',amount:0.8},retouch:['a','b','c']};
    if (cmd==='list_styles') return [style];
    if (cmd==='lightroom_state') return {connected:true,catalog:cat,selected:[],seconds_ago:1,plugin_installed:true};
    if (cmd==='catalog_photos') return {catalog:cat,photos:[]};
    if (cmd==='look_params') return {};
    if (cmd.startsWith('plugin:event')) return 1;
    if (cmd==='cull'){
      const c=args.command;
      const R=[[],['eyesClosed'],['blurry'],['duplicate'],['underexposed'],[],['motionBlur'],[],['overexposed']];
      const D=['selected','toReview','rejected','rejected','toReview','selected','rejected','selected','toReview'];
      const photos=Array.from({length:27},(_,i)=>({id:'p'+i,relPath:'',fileName:'DSC_'+(2140+i)+'.NEF',kind:'raw',capturedAt:null,width:6000,height:4000,
        exif:{camera:'Nikon Z 6III',lens:null,iso:640,shutter:'1/320',aperture:2.0,focalLength:85},thumbUrl:I[(i*4+Math.floor(i/9))%I.length],status:'analyzed',error:null,
        assessment:{score:Math.max(18,94-i*3),reasons:R[i%9],groupId:i<3?1:null,groupRank:i,breakdown:{focus:.93-(i%5)*.05,exposure:.88,eyes:i%9===1?.12:.96,aesthetic:null,uniqueness:1}},
        faces:[],mark:{flag:i===7?'pick':'none',rating:i%5===0?3:0,label:'none'},decision:D[i%9]}));
      const settings={sensitivity:'balanced',detectBlur:true,detectMotionBlur:true,detectSubjectFocus:true,artisticBlur:false,detectEyesClosed:true,detectUnderexposed:true,detectOverexposed:true,groupSimilar:true,keepPerGroup:1,detectExactDuplicates:true,groupWindowS:45,similarityThreshold:.9,sceneGapS:900};
      const proj={id:'a',name:'Example wedding',rootPath:'/x',photoCount:27,rawCount:27,createdAt:0,lastOpenedAt:0,analyzedAt:1,coverThumbUrl:I[0],counts:{selected:9,toReview:9,rejected:9},settings};
      return {stats_overview:{photos:0,shoots:0,since:null},list_projects:[proj,{...proj,id:'b',name:'Example engagement',coverThumbUrl:I[3],counts:{selected:12,toReview:5,rejected:10}}],
        get_project:{project:proj,photos,groups:[{id:1,kind:'burst',photoIds:['p0','p1','p2']}]},large_preview:I[1]}[c] ?? null;
    }
    return [];
  }
};