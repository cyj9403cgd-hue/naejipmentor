/* 디자인 시안(stitch) 색·글자 크기 설정 — 블로그 스튜디오·카드뉴스 페이지 공통 */
tailwind.config = {
  theme: { extend: {
    colors: {
      'primary':'#F5C518','on-primary':'#141414','primary-container':'#FFEFCD','on-primary-container':'#241A00',
      'secondary':'#141414','on-secondary':'#FFFFFF','secondary-container':'#353025',
      'surface':'#FFFFFF','on-surface':'#141414','on-surface-variant':'#4C463A',
      'surface-container-low':'#F4F4F2','surface-container':'#EAEAE6','surface-container-high':'#DEDED8',
      'outline':'#7D7668','outline-variant':'#DCDCD6','success':'#1B6E3A','error':'#BA1A1A'
    },
    borderRadius: { 'sm':'6px','DEFAULT':'8px','md':'12px','lg':'16px','xl':'24px','full':'9999px' },
    spacing: { 'gutter-md':'16px','page-margin':'24px' },
    fontFamily: { 'display':['"Noto Sans KR"','sans-serif'],'headline':['"Noto Sans KR"','sans-serif'],'title':['"Noto Sans KR"','sans-serif'],'body':['"Noto Sans KR"','sans-serif'],'label':['"Noto Sans KR"','sans-serif'] },
    fontSize: {
      'display-lg':['44px',{lineHeight:'56px',letterSpacing:'-0.5px',fontWeight:'700'}],
      'display-lg-mobile':['30px',{lineHeight:'40px',letterSpacing:'-0.3px',fontWeight:'700'}],
      'headline-lg':['32px',{lineHeight:'42px',letterSpacing:'-0.3px',fontWeight:'700'}],
      'headline-md':['24px',{lineHeight:'34px',letterSpacing:'-0.2px',fontWeight:'700'}],
      'headline-sm':['20px',{lineHeight:'28px',letterSpacing:'-0.1px',fontWeight:'700'}],
      'title-lg':['18px',{lineHeight:'26px',fontWeight:'700'}],
      'title-md':['16px',{lineHeight:'24px',fontWeight:'700'}],
      'body-lg':['16px',{lineHeight:'26px',fontWeight:'400'}],
      'body-md':['15px',{lineHeight:'24px',fontWeight:'400'}],
      'body-sm':['14px',{lineHeight:'22px',fontWeight:'400'}],
      'label-lg':['15px',{lineHeight:'20px',fontWeight:'700'}],
      'label-md':['13px',{lineHeight:'18px',fontWeight:'500'}],
      'label-sm':['12px',{lineHeight:'16px',fontWeight:'500'}]
    }
  } }
};
