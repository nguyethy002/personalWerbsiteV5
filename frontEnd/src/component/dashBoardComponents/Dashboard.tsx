import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  LineElement, // Add this import for line elements
  Tooltip,
  Legend,
  PointElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { Radar, Doughnut } from "react-chartjs-2";
import { DashboardImage } from "../../assets";
import PaperUnfold from "./PaperUnfold";
import LanguagesCard from "./LanguagesCard";
import GamingCard from "./GamingCard";
import { Card } from "..";
import {
  academicList,
  courseList,
  traitGraph,
  hobbieGraph,
} from "./Dashboard.data";
import "../../styles/dashboard/Dashboard.sass";

// Register the components with Chart.js
ChartJS.register(
  RadialLinearScale,
  ArcElement,
  LineElement,
  Tooltip,
  Legend,
  PointElement, // Make sure to register PointElement
  CategoryScale,
  LinearScale,
);

// match the rest of the site
ChartJS.defaults.font.family = "KoHo, sans-serif";

const TAGS = [
  "Coder",
  "Guitarist",
  "Gamer",
  "Demon Slayer fan",
  "Nature lover",
  "Artist",
];

const Dashboard = () => {
  const renderSocialList = () =>
    courseList.map((ele) => (
      <Card key={ele.title} content={ele.content} title={ele.title} />
    ));

  const renderAcademicList = () =>
    academicList.map((ele) => (
      <Card key={ele.title} content={ele.content} title={ele.title} />
    ));

  return (
    <div className="dashboard-container">
      <header className="intro">
        <div className="intro-photo">
          <PaperUnfold src={DashboardImage} alt="Thy standing under a tree" />
        </div>
        <div className="intro-content">
          <span className="page-kicker">About me</span>
          <h1>Thy Nguyen</h1>
          <p className="intro-names">
            Tea to friends · <span lang="ja">ミカ</span> Mika in Japanese
          </p>
          <p className="intro-role">27 · Software engineer &amp; biophile</p>
          <ul className="intro-tags">
            {TAGS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </header>
      <div className="dashboard-wrapper">
        <div className="dashboard">
          <div className="cards-display">
            <div className="span-row">
              {renderAcademicList()}
              {renderSocialList()}
            </div>
            <div className="card-container">
              <h2 className="card-label">A typical day</h2>
              <div className="trait">
                <Radar
                  data={traitGraph}
                  options={{
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      r: {
                        ticks: {
                          display: false,
                          maxTicksLimit: 3,
                        },
                        pointLabels: {
                          color: "rgba(146, 64, 14)",
                          font: {
                            size: 13,
                          },
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>
            <div className="card-container">
              <h2 className="card-label">Free time</h2>
              <div className="hobbie">
                <Doughnut
                  data={hobbieGraph}
                  options={{
                    plugins: {
                      legend: {
                        labels: {
                          color: "rgba(146, 64, 14)",
                          font: {
                            size: 13,
                          },
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>
            <div className="span-row">
              <LanguagesCard />
              <GamingCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
