<script setup lang="ts">
import BlueButton from '@/components/BlueButton.vue';
import GreenButton from '@/components/GreenButton.vue';

</script>

<template>
    <div class="parent">
        <h1 class="title">Eesti võimsaim ja parim veebileht tööotsinguks!</h1>
        <div class="biggest-frame">
            <div class="toootsijale">
                <div class="otsi-content">
                    <h2 class="title2">Tööotsijale</h2>
                    <p class="content">Siit saad leida erineva koormusega töid, mida saad endale sobivatel aegadel
                        põhitöö või õpingute kõrvalt teha ja lihtsalt ning kiiresti lisaraha teenida.</p>
                </div>
                <div class="otsi-nupp">
                    <GreenButton label="Varsti tulemas!" to="/" />
                </div>
            </div>
            <div class="toopakkujale">
                <div class="paku-content">
                    <h2 class="title2">Tööpakkujale</h2>
                    <p class="content">Siit leiad töötajaid sinule vajalikule teenuse täitmiseks.</p>
                </div>
                <div class="paku-nupp">
                    <BlueButton label="Tutvu teenustega" to="/teenused" />
                </div>
            </div>
        </div>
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
    background: rgb(4, 44, 73);
    background: -moz-linear-gradient(180deg, rgba(4, 44, 73, 1) 0%, rgba(9, 94, 134, 1) 100%);
    background: -webkit-linear-gradient(180deg, rgba(4, 44, 73, 1) 0%, rgba(9, 94, 134, 1) 100%);
    background: linear-gradient(180deg, rgba(4, 44, 73, 1) 0%, rgba(9, 94, 134, 1) 100%);
    filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#042c49", endColorstr="#095e86", GradientType=1);
}

.toopakkujale {
    background: rgb(7, 55, 29);
    background: -moz-linear-gradient(180deg, rgba(7, 55, 29, 1) 0%, rgba(30, 102, 64, 1) 100%);
    background: -webkit-linear-gradient(180deg, rgba(7, 55, 29, 1) 0%, rgba(30, 102, 64, 1) 100%);
    background: linear-gradient(180deg, rgba(7, 55, 29, 1) 0%, rgba(30, 102, 64, 1) 100%);
    filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#07371d", endColorstr="#1e6640", GradientType=1);
}

.toopakkujale,
.toootsijale {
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

.otsi-nupp,
.paku-nupp {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 35%;
}

.otsi-content,
.paku-content {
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