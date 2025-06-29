import React, { createContext, ReactNode, useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';

type ModalConfig = {
  title?: string;
  message?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
};

interface ModalContextProps {
  showModal: (config: ModalConfig) => void;
  hideModal: () => void;
}

const ModalContext = createContext<ModalContextProps>({
  showModal: () => {},
  hideModal: () => {},
});

export const useModal = () => useContext(ModalContext);

export const ModalContextProvider = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<ModalConfig>({});

  const showModal = (config: ModalConfig) => {
    setModalConfig(config);
    setVisible(true);
  };

  const hideModal = () => {
    setVisible(false);
    setModalConfig({});
  };

  const handleConfirm = () => {
    modalConfig.onConfirm?.();
    hideModal();
  };

  const handleCancel = () => {
    modalConfig.onCancel?.();
    hideModal();
  };

  return (
    <ModalContext.Provider value={{ showModal, hideModal }}>
      {children}
      <Modal isVisible={visible} onBackdropPress={hideModal}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>{modalConfig.title || 'Notice'}</Text>
          <Text style={styles.message}>{modalConfig.message}</Text>
          <View style={styles.buttonRow}>
            {modalConfig.cancelText && (
              <TouchableOpacity style={styles.button} onPress={handleCancel}>
                <Text style={styles.cancelText}>{modalConfig.cancelText}</Text>
              </TouchableOpacity>
            )}
            {modalConfig.confirmText && (
              <TouchableOpacity style={styles.button} onPress={handleConfirm}>
                <Text style={styles.confirmText}>
                  {modalConfig.confirmText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </ModalContext.Provider>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
  },
  button: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  cancelText: {
    color: 'gray',
  },
  confirmText: {
    color: 'blue',
  },
});
