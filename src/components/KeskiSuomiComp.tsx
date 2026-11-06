import React from 'react';
import { IonListHeader, IonItem, IonLabel, IonList } from '@ionic/react';

const KeskiSuomiComp: React.FC = () => {
    return (  
      <IonList className='kalastupaikkaLista'>
        <IonListHeader className='kalastupaikkaHeader' lines="none" >
          <IonLabel><strong>Keski-Suomen kalastuspaikkoja</strong></IonLabel>
        </IonListHeader>
        <IonItem button routerLink="/pihtipudas" detail lines="inset">
          <IonLabel>Pihtiputaan alue</IonLabel>
        </IonItem>
        <IonItem button routerLink="/kivijarvi" detail lines="inset">
          <IonLabel>Kivijärven alue</IonLabel>
        </IonItem>
        <IonItem button routerLink="/saarijarvi" detail lines="inset">
          <IonLabel>Saarijärven alue</IonLabel>
        </IonItem>
        <IonItem button routerLink="/pohjois-keitele" detail lines="inset">
          <IonLabel>Ylä- ja Keski-Keiteleen alue</IonLabel>
        </IonItem>
        <IonItem detail lines="none">
          <IonLabel>Super Mario World</IonLabel>
        </IonItem>
      </IonList>      
    );
}

export default KeskiSuomiComp;