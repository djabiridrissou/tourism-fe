import PopularDestinations from "./PopularDestinations";
import QuickStats from "./QuickStats";
import RecentActivity from "./RecentActivity";

const DashboardSection: React.FC = () => {
    return (
      <div className="space-y-6">
        <QuickStats />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentActivity />
          <PopularDestinations />
        </div>
        
        {/* Additional dashboard content can be added here */}
      </div>
    );
  };

  export default DashboardSection;