import React from 'react';
import { IonListHeader, IonItem, IonLabel, IonList } from '@ionic/react';

const KeskiSuomiComp: React.FC = () => {
    return (  
      <IonList className='kalastupaikkaLista'>
        <IonListHeader className='kalastupaikkaHeader'>
          <IonLabel><strong>Etelä-Pohjanmaan, Pohjanmaan ja Keski-Pohjanmaan kalastuspaikkoja</strong></IonLabel>
        </IonListHeader>
        <IonItem button routerLink="/syvalampi" detail lines="none">
          <IonLabel>Syvälampi - Syvis</IonLabel>
        </IonItem>
        <IonItem button routerLink="/kivijarvi" detail lines="none">
          <IonLabel>Kivijärvi</IonLabel>
        </IonItem>
        <IonItem button routerLink="/saarijarvi" detail lines="none">
          <IonLabel>Saarijärven alue</IonLabel>
        </IonItem>
        <IonItem button routerLink="/pohjois-keitele" detail lines="none">
          <IonLabel>Ylä- ja Keski-Keitele</IonLabel>
        </IonItem>
        <IonItem detail lines="none">
          <IonLabel>Pac-Man</IonLabel>
        </IonItem>
        <IonItem detail lines="none">
          <IonLabel>Super Mario World</IonLabel>
        </IonItem>
      </IonList>      
    );
}

export default KeskiSuomiComp;