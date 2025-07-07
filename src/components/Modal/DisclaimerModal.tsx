import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, Dialog, Portal, Text } from 'react-native-paper';
import { LEGAL_TEXT } from '../../constants/Legal.constants';

interface DisclaimerModalProps {
  visible: boolean;
  onAccept: () => void;
  onDecline?: () => void;
}

const DisclaimerModal: React.FC<DisclaimerModalProps> = ({
  visible,
  onAccept,
  onDecline,
}) => {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDecline}>
        {/* <Dialog.Icon icon="alert" theme={{ colors: { primary: 'green' } }} /> */}
        <Dialog.Title>{LEGAL_TEXT.disclaimer.title}</Dialog.Title>
        <Dialog.ScrollArea>
          <Text variant="bodyMedium" style={styles.message}>
            {LEGAL_TEXT.disclaimer.message}
          </Text>
        </Dialog.ScrollArea>
        <Dialog.Actions>
          {onDecline && <Button onPress={onDecline}>Decline</Button>}
          <Button onPress={onAccept}>Accept</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

export default DisclaimerModal;

const styles = StyleSheet.create({
  message: {
    paddingHorizontal: 5,
    paddingVertical: 5,
    marginVertical: 5,
    textAlign: 'justify',
  },
});
