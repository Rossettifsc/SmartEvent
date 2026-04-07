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

 <div class="calendario"><ion-datetime></ion-datetime></div>

 
      
    </ion-content>
 
    <div class="caixinha">
    <ion-accordion-group>
    <ion-accordion value="first">
      <ion-item slot="header" color="light">
        <ion-label>Carnaval</ion-label>
      </ion-item>
      <div class="ion-padding" slot="content">O Carnaval é a principal festa popular brasileira. As comemorações ocorrem todos os anos, nos meses de fevereiro ou março, começando no sábado e estendendo-se até a Terça-feira de Carnaval. As celebrações carnavalescas terminam na Quarta-feira de Cinzas, dia que marca o início da Quaresma. As festas de Carnaval são adaptadas de acordo com a história e a cultura local. Em geral, as pessoas dançam, comem e bebem alegremente em festas, bailes de máscaras, bailes de fantasias, desfiles de blocos, escolas de samba, trios elétricos e até na própria rua.</div>
    </ion-accordion>
    <ion-accordion value="second">
      <ion-item slot="header" color="light">
        <ion-label>Natal</ion-label>
      </ion-item>
      <div class="ion-padding" slot="content">O Natal é a data em que os cristãos comemoram o nascimento de Jesus Cristo. Durante muitos anos após seu nascimento, essa comemoração era feita em dias diferentes, pois não se sabia a data exata de seu nascimento.</div>
    </ion-accordion>
    <ion-accordion value="third">
      <ion-item slot="header" color="light">
        <ion-label>Halloween</ion-label>
      </ion-item>
      <div class="ion-padding" slot="content">Halloween é uma festividade que ocorre anualmente em 31 de outubro, comemorando o final do verão e o início do inverno. É uma tradição que se originou na Irlanda e é celebrada em muitos países, especialmente nos Estados Unidos. As pessoas costumam se disfarçar de fantasmas, demônios e outros personagens assustadores, além de visitar casas para pedir doces.</div>
    </ion-accordion>
  </ion-accordion-group>
  </div>
<ion-button @click="router.push('/home')">ir para home</ion-button>
 
  </ion-page>

  

  
</template>
 
<script setup lang="ts">
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import router from '@/router';
import { IonDatetime } from '@ionic/vue';
import { IonAccordion, IonAccordionGroup, IonItem, IonLabel } from '@ionic/vue';
</script>
 
<style scoped>

.calendario {
  justify-content: center;
  align-items: center;
  display: flex;
  margin-top: 100px;
}

#container {
  text-align: center;
 
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}
 
#container strong {
  font-size: 20px;
  line-height: 26px;
}
 
#container p {
  font-size: 16px;
  line-height: 22px;
 
  color: #8c8c8c;
 
  margin: 0;
}
 
#container a {
  text-decoration: none;
}
</style>
 