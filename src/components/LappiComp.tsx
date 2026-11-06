import React from 'react';
import { IonListHeader, IonItem, IonLabel, IonList } from '@ionic/react';

const KainuuComp: React.FC = () => {
    return (  
      <IonList className='kalastupaikkaLista'>
        <IonListHeader className='kalastupaikkaHeader' lines="none">
          <IonLabel><strong>Lapin kalastuspaikkoja</strong></IonLabel>
        </IonListHeader>
        <IonItem button routerLink="/inarijoki" detail lines="inset">
          <IonLabel>Inari- ja Kietsimäjoki</IonLabel>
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

export default KainuuComp;