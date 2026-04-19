import React from 'react';

const DashboardLayout = ({children}) => {
    return (
        <div>
           <p>common part of the dash</p>
          <main>
            {children}
          </main>
        </div>
    );
};

export default DashboardLayout;