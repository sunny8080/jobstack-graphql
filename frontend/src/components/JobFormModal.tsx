import React, { useRef } from 'react';
import type { JobInterface } from '../types/job.types';
import { useApolloClient, useMutation } from '@apollo/client/react';
import { CreateJobDocument, DeleteJobDocument, UpdateJobDocument, type EmploymentType } from '../generated/graphql';
import { useAuth } from '../context/AuthContext';
// import { gql } from '@apollo/client';
import type { Reference } from '@apollo/client';

type Props = {
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
  editingJob: JobInterface | null;
  setEditingJob: React.Dispatch<React.SetStateAction<JobInterface | null>>;
};

const isEmploymentType = (value: string): value is EmploymentType => ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP'].includes(value);

const JobFormModal = ({ setModal, editingJob, setEditingJob }: Props) => {
  const [createJobMutate, { loading: createLoading }] = useMutation(CreateJobDocument);
  const [updateJobMutate, { loading: updateLoading }] = useMutation(UpdateJobDocument);
  const [deleteJobMutate, { loading: deleteLoading }] = useMutation(DeleteJobDocument);
  const client = useApolloClient();
  const loading = createLoading || updateLoading;
  const formRef = useRef<HTMLFormElement>(null);
  const { user } = useAuth();

  const onSaveJob = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const title = formData.get('title')?.toString();
    const description = formData.get('description')?.toString();
    const location = formData.get('location')?.toString();
    const employmentType = formData.get('employmentType')?.toString();
    const category = formData.get('category')?.toString();
    const salaryRange = formData.get('salaryRange')?.toString();

    if (!(title && description && location && employmentType && category && isEmploymentType(employmentType))) {
      alert('Some data are missing!');
      return;
    }

    try {
      const input = { title, description, location, employmentType, category, salaryRange };
      let res = null;

      if (editingJob) {
        res = await updateJobMutate({
          variables: {
            input: {
              ...input,
              id: editingJob.id,
            },
          },
        });
      } else {
        res = await createJobMutate({
          variables: {
            input,
          },
        });

        if (res.data?.createJob) {
          // update jobs cache inside user query
          const userCacheId = client.cache.identify({
            __typename: 'User',
            id: user?.id,
          });

          const newJob = res.data.createJob;

          if (userCacheId) {
            client.cache.modify({
              id: userCacheId,
              fields: {
                postedJobs(existingJobRefs = [], { toReference }) {
                  // const newJobRef = client.cache.writeFragment({
                  //   fragment: gql`
                  //     fragment NewJob on Job {
                  //       id
                  //       title
                  //       description
                  //       createdAt
                  //       category
                  //       location
                  //       employmentType
                  //       salaryRange
                  //       applicationCount
                  //     }
                  //   `,
                  //   data: newJob,
                  // });

                  const newJobRef = toReference(newJob);
                  return newJobRef ? [newJobRef, ...existingJobRefs] : existingJobRefs;
                },
              },
            });
          }
        }
      }

      if (res.data) {
        setModal('');
        setEditingJob(null);
        formRef.current?.reset();
      }
    } catch (error) {
      // do nothing
    }
  };

  const onDeleteJob = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    if (!editingJob?.id) return;

    try {
      const res = await deleteJobMutate({
        variables: {
          id: editingJob.id,
        },
      });
      if (res.data?.deleteJob) {
        // 1. remove job reference from User.postedJobs in apollo cache
        client.cache.modify({
          id: client.cache.identify({
            __typename: 'User',
            id: user?.id,
          }),
          fields: {
            postedJobs(existingJobRefs = [], { readField }) {
              return existingJobRefs.filter((jobRef: Reference) => readField('id', jobRef) !== editingJob.id);
            },
          },
        });

        // 2. remove deleted job cache
        client.cache.evict({
          id: client.cache.identify({
            __typename: 'Job',
            id: editingJob.id,
          }),
        });

        // 3. remove unreachable cache
        client.cache.gc();

        setModal('');
        setEditingJob(null);
        // alert(res.data.deleteJob);
      }
    } catch (error: any) {
      alert(error?.errors[0]?.message);
      // do nothing
    }
  };

  return (
    <>
      <div className="eyebrow muted">{editingJob ? 'MAKE A CHANGE' : 'MEET YOUR NEXT GREAT HIRE'}</div>
      <h2>{editingJob ? 'Update your job post.' : 'Post a new role.'}</h2>
      <p className="modal-subtitle">The right person is out there. Tell them a little about the work.</p>

      <form className="modal-form job-editor" onSubmit={onSaveJob} ref={formRef}>
        <label>
          Job title
          <input name="title" placeholder="e.g. Product Designer" defaultValue={editingJob?.title} required />
        </label>
        <div className="form-pair">
          <label>
            Location
            <input name="location" placeholder="Remote · US" defaultValue={editingJob?.location} required />
          </label>

          <label>
            Salary range
            <input name="salaryRange" placeholder="$120k - $160k" defaultValue={editingJob?.salaryRange} />
          </label>
        </div>
        <div className="form-pair">
          <label>
            Category
            <select name="category" defaultValue={editingJob?.category || 'Engineering'}>
              <option>Engineering</option>
              <option>Design</option>
              <option>Marketing</option>
              <option>Product</option>
              <option>Data</option>
            </select>
          </label>

          <label>
            Job type
            <select name="employmentType" defaultValue={editingJob?.employmentType || 'FULL_TIME'}>
              <option value="FULL_TIME">Full time</option>
              <option value="PART_TIME">Part time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERNSHIP">Internship</option>
            </select>
          </label>
        </div>

        <label>
          About the role
          <textarea name="description" rows={5} placeholder="What will they work on?" defaultValue={editingJob?.description} required />
        </label>

        <button className="button button-purple full-button" type="submit" disabled={loading}>
          {loading ? (editingJob ? 'Saving changes...' : 'Publishing job...') : editingJob ? 'Save changes' : 'Publish job'}
          <span>↗</span>
        </button>

        {editingJob && (
          <button className="button button-danger full-button mt-4" type="button" onClick={onDeleteJob}>
            {deleteLoading ? 'Deleting this job...' : 'Delete this job'}
          </button>
        )}
      </form>
    </>
  );
};

export default JobFormModal;
