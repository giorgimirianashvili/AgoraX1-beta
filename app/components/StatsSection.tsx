export default function StatsSection() {
  const stats = [
    {
      number: "10M+",
      label: "Transactions Processed",
      description: "Secure and fast payment processing"
    },
    {
      number: "50K+",
      label: "Active Users",
      description: "Trusted by businesses worldwide"
    },
    {
      number: "99.9%",
      label: "Uptime",
      description: "Reliable service you can count on"
    },
    {
      number: "$2B+",
      label: "Volume Processed",
      description: "Billions in transactions handled"
    }
  ];

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Our platform has processed millions of transactions and helped 
            businesses of all sizes grow their financial operations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-blue-100 mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-blue-200">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 