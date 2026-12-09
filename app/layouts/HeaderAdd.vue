<template>
  <!-- 页眉底色自上而下盖住插画，文字与车票留在上方。 -->
  <div aria-hidden="true"
       class="header-extension pointer-events-none absolute inset-x-0 -top-12 z-1 h-12 bg-[rgb(209_213_219/.2)]
              flat:h-[calc(100%+3rem)] flat:bg-canvas
              motion-safe:transition-[height,background-color] motion-safe:duration-600 motion-safe:ease-in-out"></div>
</template>
