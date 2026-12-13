
<script setup lang="ts">
import HeaderSection from './components/HeaderSection.vue';
import FooterSection from './components/FooterSection.vue'
</script>

<template>
    <div class="pagina">
        <HeaderSection />
        <main>
            <RouterView />
        </main>
        <FooterSection />
    </div>
</template>

<style>
#app {
    min-height: 100vh;
}

.pagina {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.pagina > main {
    flex: 1;
    width: 100%;
}
</style>
