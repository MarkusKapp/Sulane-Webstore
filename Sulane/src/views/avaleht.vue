<script setup lang="ts">
import BlueButton from '@/components/BlueButton.vue';
import GreenButton from '@/components/GreenButton.vue';
import WorkerProfile from '@/components/WorkerProfile.vue';

</script>

<template>
    <div class="parent">
        <h1 class="title">Eesti võimsaim ja parim veebileht tööotsinguks!</h1>
        <div class="biggest-frame">
            <div class="toootsijale">
                <div class="otsi-content">
                    <h2 class="title2">Tööotsijale</h2>
                    <p class="content">Siit saad leida erineva koormusega töid, mida saad endale sobivatel aegadel põhitöö või õpingute kõrvalt teha ja lihtsalt ning kiiresti lisaraha teenida.</p>
                </div>
                <div class="otsi-nupp"><GreenButton label="Varsti tulemas!" to="/" /></div>
            </div>
            <div class="toopakkujale">
                <div class="paku-content">
                    <h2 class="title2">Tööpakkujale</h2>
                    <p class="content">Siit leiad töötajaid sinule vajalikule teenuse täitmiseks.</p>
                </div>
                <div class="paku-nupp"><BlueButton label="Tutvu teenustega" to="/teenused" /></div>
            </div>
        </div>
        <WorkerProfile :worker_name="Sulane McWorker" :content_title="Pealkiri" :content_text="lkadlkadlkjdflkjsdflkj" :rating="5" :tags="märksõnad fdasdas,
         adasdasdasd, asdadasdasda">a</WorkerProfile>
    </div>
</template>


<style scoped>
.title {
    caret-color: transparent;
    padding-bottom: 2rem;
}
.parent {
    caret-color: transparent;
    flex-direction: column;
    display: flex;
    align-items: center;
    justify-content: center;
}
h2 {
    font-family: "Maven Pro";
    color: #F0F0F0;
    font-weight: bold;
    font-size: 30px;
    }

.biggest-frame {
    display: flex;
    justify-content: center;
    gap: 3rem;
}
@media (max-width:850px) {
    .biggest-frame {
        flex-direction: column;
    }
}
h1 {
    color: #F0F0F0;
    font-family: "Maven Pro";
    font-weight: bold;
    text-align: center;
}
.toootsijale {
    background:#095E86;
}
.toopakkujale {
    background: #1C5E3B;
}
.toopakkujale, .toootsijale {
    padding: 0.7rem;
    border-radius: 1rem;
    width: 20rem;
    height: 30rem;
}
p {
    font-family: "Maven Pro";
    color: #F0F0F0;
    display: inline-block;
    font-size: 1.4rem;
    text-align: center;
}
.otsi-nupp, .paku-nupp {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 35%;
}
.otsi-content, .paku-content {
    height: 65%;
    display: flex;
    align-items: center;
    justify-content: space-around;
    flex-direction: column;
    margin-left: 0.7rem;
    margin-right: 0.5rem;
}
.title2 {
    height: 25%;
    display: flex;
    align-items: center;
}
.content {
    height: 65%;
    display: flex;
    align-items: center;
}
</style>