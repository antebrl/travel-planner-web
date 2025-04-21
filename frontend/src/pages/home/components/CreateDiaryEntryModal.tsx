import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalProps,
  VStack
} from '@chakra-ui/react';
import { Form, Formik } from 'formik';
import { InputControl, SubmitButton, TextareaControl } from 'formik-chakra-ui';
import { DiaryEntry } from '../../../adapter/api/__generated';
import ReactSelectControl from '../../../components/ReactSelectControl.tsx';
import { GroupBase } from 'react-select';
import { useApiClient } from '../../../adapter/api/useApiClient.ts';
import { OptionBase } from 'chakra-react-select';

interface TagOption extends OptionBase {
  id?: string;
  label: string;
  value: string;
}

type Entry = Omit<DiaryEntry, 'id' | 'createdAt' | 'updatedAt'> &
  Partial<Pick<DiaryEntry, 'id'>>;

export const CreateDiaryEntryModal = ({
                                        initialValues,
                                        onSubmit,
                                        ...restProps
                                      }: Omit<ModalProps, 'children'> & {
  initialValues: Entry | null;
  onSubmit?: (data: Entry) => void;
}) => {
  const client = useApiClient();
  return (
    <Modal {...restProps}>

      <ModalOverlay />

      <Formik<Entry>
        initialValues={initialValues ?? { title: '', content: '', tags: [] }}
        onSubmit={(e, formikHelpers) => {
          console.log('submit');
          onSubmit?.(e);
          formikHelpers.setSubmitting(false);
        }}
      >
        <ModalContent as={Form}>
          <ModalHeader>
            {initialValues
              ? 'Tagebucheintrag bearbeiten'
              : 'Tagebucheintrag erstellen'}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <InputControl name={'title'} label={'Title'} />
              <TextareaControl name={'content'} label={'Content'} />

              <ReactSelectControl<TagOption, true, GroupBase<TagOption>>
                name="tags"
                label="Tags"
                selectProps={{
                  isMulti: true,
                  defaultOptions: true,
                  loadOptions: async (inputValue) => {
                    const tags = await client.getTags();
                    console.log(tags);
                    if (tags.status === 200) {
                      return tags.data
                        .filter((tag) => tag?.name?.includes(inputValue))
                        .map((tag) => ({
                          id: tag.id,
                          label: tag.name ?? '',
                          value: tag.name ?? ''
                        }));
                    }
                    return [];
                  }
                }}
              />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <SubmitButton>
              {initialValues ? 'Eintrag bearbeiten' : 'Eintrag erstellen'}
            </SubmitButton>
          </ModalFooter>
        </ModalContent>
      </Formik>
    </Modal>
  );
};
