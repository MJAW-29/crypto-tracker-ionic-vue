<template>
  <ion-item>
    <ion-grid>
      <ion-row>
        <ion-col size="3">
          {{ coin.rank }}
        </ion-col>
        <ion-col size="5">
          {{ coin.name }} <br>
          {{ coin.symbol }}
        </ion-col>
        <ion-col size="4">
          USD {{ coin.price_usd }}
        </ion-col>
      </ion-row>
    </ion-grid>
  </ion-item>
</template>

<script lang="ts">
import { IonItem, IonGrid, IonRow, IonCol } from '@ionic/vue';
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'CryptoListItem',
  components: {
    IonItem,
    IonGrid,
    IonRow,
    IonCol
  },
  props: {
    coin: Object
  }
});
</script>
