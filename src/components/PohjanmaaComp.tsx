import React from 'react';
import { IonListHeader, IonItem, IonLabel, IonList } from '@ionic/react';

const KeskiSuomiComp: React.FC = () => {
    return (  
      <IonList className='kalastupaikkaLista'>
        <IonListHeader className='kalastupaikkaHeader' lines="none">
          <IonLabel><strong>Etelä-Pohjanmaan, Pohjanmaan ja Keski-Pohjanmaan kalastuspaikkoja</strong></IonLabel>
        </IonListHeader>
        <IonItem button routerLink="/syvalampi" detail lines="inset">
          <IonLabel>Syvälampi - Syvis</IonLabel>
        </IonItem>
        <IonItem button routerLink="/kivijarvi" detail lines="inset">
          <IonLabel>Kivijärvi</IonLabel>
        </IonItem>
        <IonItem button routerLink="/saarijarvi" detail lines="inset">
          <IonLabel>Saarijärven alue</IonLabel>
        </IonItem>
        <IonItem button routerLink="/pohjois-keitele" detail lines="inset">
          <IonLabel>Ylä- ja Keski-Keitele</IonLabel>
        </IonItem>
        <IonItem detail lines="inset">
          <IonLabel>Pac-Man</IonLabel>
        </IonItem>
        <IonItem detail lines="none">
          <IonLabel>Super Mario World</IonLabel>
        </IonItem>
      </IonList>      
    );
}

export default KeskiSuomiComp;