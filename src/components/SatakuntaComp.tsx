import React from 'react';
import { IonListHeader, IonItem, IonLabel, IonList } from '@ionic/react';

const SatakuntaComp: React.FC = () => {
    return (  
      <IonList className='kalastupaikkaLista'>
        <IonListHeader className='kalastupaikkaHeader' lines="none">
          <IonLabel><strong>Satakunnan ja Pirkanmaan kalastuspaikkoja</strong></IonLabel>
        </IonListHeader>
        <IonItem button routerLink="/siuronkoski" detail lines="inset">
          <IonLabel>Siuronkoski</IonLabel>
        </IonItem>
        <IonItem button routerLink="/paistunturi" detail lines="inset">
          <IonLabel>Paistunturin erämaa-alue</IonLabel>
        </IonItem>
        <IonItem button routerLink="/konkameno" detail lines="inset">
          <IonLabel>Könkämäeno</IonLabel>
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

export default SatakuntaComp;