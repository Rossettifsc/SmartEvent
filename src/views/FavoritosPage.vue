<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Blank</ion-title>
      </ion-toolbar>
    </ion-header>
 
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Blank</ion-title>
        </ion-toolbar>
      </ion-header>
 <br>
      <div class="coisinha"><ion-range label-placement="stacked" label="avalie sua felicidade"></ion-range>
    </div>
    </ion-content>
 
<ion-button @click="router.push('/home')">ir para home</ion-button>
 
  </ion-page>

  

</template>

<script setup lang="ts">
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import router from '@/router';
import { IonRange } from '@ionic/vue';
</script>

<style>
.coisinha {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 300px;
}
</style>