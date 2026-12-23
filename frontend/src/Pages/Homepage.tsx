import { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import { JobCard } from '../components/JobCard';
import Icon from '../components/Icon';
import { useNavigate } from 'react-router';

import { useApolloClient, useQuery } from '@apollo/client/react';
import { GetJobsDocument, JobFragmentFragmentDoc } from '../generated/graphql';
import { useAuth } from '../context/AuthContext';
import { useFragment } from '../generated';

type Props = {
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
};

const Homepage = ({ setModal }: Props) => {
  const [search, setSearch] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  const limit = 5;
  const [page, setPage] = useState(1);
  const client = useApolloClient();

  const { loading, data } = useQuery(GetJobsDocument, {
    variables: {
      offset: (page - 1) * limit,
      limit,
    },
  });

  const jobsData = data?.jobs;
  const jobs = useFragment(JobFragmentFragmentDoc, data?.jobs.jobs ?? []);

  useEffect(() => {
    // invalidate queries in case of homepage mount again
    client.cache.evict({ id: 'ROOT_QUERY', fieldName: 'jobs' });
  }, [client]);

  return (
    <>
      <main>
        <section className="hero-wrap">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot" /> THE NEXT STEP STARTS HERE
            </div>
            <h1>
              Work that
              <br />
              <span>works for you.</span>
            </h1>
            <p className="hero-copy">
              Find a role that feels right. Discover thoughtful teams
              <br className="desktop-break" /> building what’s next.
            </p>
            <div className="hero-search">
              <div className="search-input-wrap">
                <Icon name="search" />
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                  }}
                  placeholder="Job title, skill, or company"
                  aria-label="Search jobs"
                />
                <kbd>⌘ K</kbd>
              </div>
              <span className="search-divider" />
              <button className="location-select">
                <Icon name="pin" />
                <span>Anywhere</span>
                <span className="down-chevron">⌄</span>
              </button>
              <button className="button button-purple search-button" onClick={() => document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })}>
                Search jobs <span>↗</span>
              </button>
            </div>
            <div className="popular-searches">
              <span>Popular:</span>
              {['Product design', 'Remote', 'Engineering'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setSearch(item);
                  }}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="hero-art">
            <div className="sun-shape" />
            <div className="art-card card-back">
              <div className="tiny-card-head">
                <span className="mini-logo violet">L</span>
                <span className="tiny-lines">
                  <i />
                  <i />
                </span>
                <span className="dots">···</span>
              </div>
              <div className="skeleton-line long" />
              <div className="skeleton-line short" />
              <div className="art-tag-row">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="art-card card-front">
              <div className="card-label">A GOOD FIT, FOUND.</div>
              <div className="match-row">
                <span className="mini-logo green">✳</span>
                <div>
                  <b>Design with purpose</b>
                  <small>Product Designer · Remote</small>
                </div>
                <span className="match-check">✓</span>
              </div>
              <div className="match-row">
                <span className="mini-logo peach">◒</span>
                <div>
                  <b>Make things matter</b>
                  <small>Creative Lead · Brooklyn, NY</small>
                </div>
                <span className="match-check">✓</span>
              </div>
              <div className="match-row">
                <span className="mini-logo blue">◈</span>
                <div>
                  <b>Build what’s next</b>
                  <small>Product Manager · Hybrid</small>
                </div>
                <span className="match-check">✓</span>
              </div>
            </div>
            <div className="floating-note">
              <span className="note-icon">✦</span>
              <span>
                <b>Good things ahead</b>
                <small>One new opportunity</small>
              </span>
            </div>
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✦</div>
          </div>
          <div className="hero-bottom">
            <span>CURATED FOR YOUR NEXT CHAPTER</span>
            <div className="trust-logos">
              <b>◩ Linear</b>
              <b>▲ Vercel</b>
              <b>◉ notion</b>
              <b>Figma</b>
              <b>◈ stripe</b>
            </div>
            <span>GOOD PEOPLE. GOOD WORK.</span>
          </div>
        </section>

        <section className="jobs-section" id="jobs">
          <div className="jobs-heading">
            <div>
              <div className="eyebrow muted">
                A LITTLE LESS SCROLLING, A LOT MORE <span>OPPORTUNITY.</span>
              </div>
              <h2>Find your kind of work.</h2>
              <p>Thoughtful teams. Meaningful work. Your next chapter.</p>
            </div>
          </div>
          <div className="jobs-list">
            {loading && <div>Loading jobs ...</div>}

            {jobs.map((job) => (
              <JobCard job={job} key={job.id} />
            ))}

            {!loading && jobs.length === 0 && (
              <div className="empty-state">
                <span>⌕</span>
                <h3>No jobs found just yet.</h3>
                <p>Try a different search or category. Your next opportunity is out there.</p>
                <button
                  className="button button-dark"
                  onClick={() => {
                    setSearch('');
                  }}>
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {jobsData?.jobs.length && (
            <div className="pagination">
              <span>
                Showing <b>{jobsData.jobs.length}</b> of <b>{jobsData.totalCount}</b> opportunities
              </span>
              <div className="page-controls">
                <button disabled={!jobsData.hasPreviousPage} onClick={() => setPage((prev) => prev - 1)}>
                  ←
                </button>

                <span className="flex items-center mx-2">
                  Page {jobsData.currentPage} of {jobsData.totalPages}
                </span>

                <button disabled={!jobsData.hasNextPage} onClick={() => setPage((prev) => prev + 1)}>
                  →
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="employer-banner">
          <div className="banner-star">✳</div>
          <div>
            <div className="eyebrow">FOR THE TEAMS BUILDING WHAT’S NEXT</div>
            <h2>
              Good people are
              <br />
              out there. Let’s find them.
            </h2>
            <p>Meet your next great teammate on Jobstack.</p>
          </div>
          <button className="button button-light" onClick={() => (user?.role === 'EMPLOYER' ? navigate('/dashboard') : setModal('signup'))}>
            {user?.role === 'EMPLOYER' ? 'Post a job' : 'Apply for a job'} <span>↗</span>
          </button>
          <div className="banner-decoration">✳</div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Homepage;
