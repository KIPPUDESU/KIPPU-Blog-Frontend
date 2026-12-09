<template>
  <div class="home-banner relative isolate w-full">
    <!-- 延伸页眉 -->
    <HeaderAdd />
    <!-- 头图容器，手机端的插画放在车票里 -->
    <div class="hero-stage relative overflow-clip bg-canvas motion-safe:transition-colors motion-safe:duration-600 motion-safe:ease-in-out
                before:absolute before:inset-0 before:bg-slate-50
                sm:before:border-b sm:before:border-(--paper-edge)
                sm:before:bg-[linear-gradient(112deg,var(--color-action-wash),white_52%,var(--color-rose-wash))]
                sm:after:pointer-events-none sm:after:absolute sm:after:inset-0 sm:after:z-1
                sm:after:shadow-[inset_0_-5px_6px_rgb(0_0_0/20%)] sm:flat:after:shadow-[inset_0_-5px_6px_transparent]
                motion-safe:after:transition-shadow motion-safe:after:duration-600 motion-safe:after:ease-in-out">
      <div class="hero-spread relative mx-auto max-w-site px-4 pt-4 pb-2
                  sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)] sm:items-center sm:gap-[clamp(.75rem,2vw,3rem)]
                  sm:[--hero-inset:clamp(1.5rem,2.8vw,3.5rem)] sm:px-[clamp(1.25rem,4.3vw,5.5rem)] sm:py-(--hero-inset)
                  lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)]">
        <div class="hero-scene relative hidden self-stretch sm:grid">
          <!-- 插画背景，点阵在透明尾巴前淡出 -->
          <div aria-hidden="true"
               class="scene-window absolute -bottom-[26%] -left-[6%] h-[131%] w-[114%] -rotate-6
                      rounded-[50%_50%_0_0/75%_75%_0_0] border-[clamp(4px,.5vw,8px)] border-white outline-1
                      -outline-offset-1 outline-sky
                      bg-[color-mix(in_srgb,var(--color-sky)_51%,white)]
                      bg-[radial-gradient(circle,rgb(255_255_255/.86)_1px,transparent_1.4px)]
                      bg-size-[10px_10px] mask-[linear-gradient(to_right,black_62%,transparent_79%)]
                      lg:mask-[linear-gradient(to_right,black_70%,transparent_86%)]"></div>
          <!-- 切到平面时插画上移，左侧标题落下 -->
          <picture class="contents">
            <source media="(max-width: 639px)" srcset="/img/eguegugang-mobile.webp">
            <img class="scene-art absolute top-1/2 -left-[5%] h-auto w-[114%] max-w-none -translate-y-[35%]
                        lg:left-0 lg:w-[106%] lg:-translate-y-[34%]
                        flat:top-0 flat:translate-y-[calc(-100%-var(--hero-inset))]
                        lg:flat:translate-y-[calc(-100%-var(--hero-inset))]
                        motion-safe:transition-[top,translate] motion-safe:duration-600 motion-safe:ease-in-out"
                 src="/img/eguegugang-wide.webp"
                 srcset="/img/eguegugang-mobile.webp 480w, /img/eguegugang-wide.webp 1440w"
                 sizes="(min-width: 1920px) 1050px, 54vw"
                 alt="" fetchpriority="high" width="1574" height="2048">
          </picture>
          <BannerLeftInfo />
        </div>
        <!-- 右侧名片 -->
        <BannerRightInfo />
      </div>
    </div>
  </div>
</template>
