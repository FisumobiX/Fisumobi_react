import React from 'react';
import { IonListHeader, IonItem, IonLabel, IonList } from '@ionic/react';

const UusimaaComp: React.FC = () => {
    return (  
      <IonList className='kalastupaikkaLista'>
        <IonListHeader className='kalastupaikkaHeader' lines="none">
          <IonLabel><strong>Uudenmaan kalastuspaikkoja</strong></IonLabel>
        </IonListHeader>
        <IonItem button routerLink="/ridas" detail lines="inset">
          <IonLabel>Ridas- ja Sykärijärvi</IonLabel>
        </IonItem>
        <IonItem button routerLink="/hiidenvesi" detail lines="inset">
          <IonLabel>Hiidenvesi</IonLabel>
        </IonItem>
        <IonItem button routerLink="/karkkilankosket" detail lines="inset">
          <IonLabel>Karkkilankosket</IonLabel>
        </IonItem>
        <IonItem button routerLink="/nuuksio" detail lines="inset">
          <IonLabel>Nuuksio</IonLabel>
        </IonItem>
        <IonItem button routerLink="/lantinensuomenlahti" detail lines="inset">
          <IonLabel>Läntinen Suomenlahti</IonLabel>
        </IonItem>
        <IonItem detail lines="inset">
          <IonLabel>Pac-Man</IonLabel>
        </IonItem>
        <IonItem detail lines="none" routerLink="/vantaanjoki">
          <IonLabel>Vantaanjoki</IonLabel>
        </IonItem>
      </IonList>      
    );
}

export default UusimaaComp;