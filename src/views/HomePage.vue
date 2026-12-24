<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Crypto List</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="fetchData()">
            REFRESH
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-refresher slot="fixed" @ionRefresh="refresh($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>

      <ion-list>
        <CryptoListItem
          v-for="crypto in cryptos"
          :key="crypto.id"
          :coin="crypto"
        />
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonRefresher,
  IonRefresherContent,
  IonList
} from '@ionic/vue';

import CryptoListItem from '@/components/CryptoListItem.vue';
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'HomePage',
  components: {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonRefresher,
    IonRefresherContent,
    IonList,
    CryptoListItem
  },
  data() {
    return {
      cryptos: []
    };
  },
  mounted() {
    this.fetchData();
  },
  methods: {
    fetchData() {
      this.axios
        .get('https://api.coinlore.net/api/tickers/')
        .then((response: any) => {
          this.cryptos = response.data.data;
        });
    },
    refresh(event: CustomEvent) {
      this.fetchData();
      setTimeout(() => {
        (event.target as HTMLIonRefresherElement).complete();
      }, 1000);
    }
  }
});
</script>
