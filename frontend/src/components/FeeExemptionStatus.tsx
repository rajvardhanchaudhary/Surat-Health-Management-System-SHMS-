import React, { useMemo } from 'react';
import { FeeExemptionStatus as FeeExemptionStatusType } from '../api/feeExemptionClient';

interface FeeExemptionStatusProps {
  status: FeeExemptionStatusType | null;
  loading: boolean;
  error: string | null;
}

export const FeeExemptionStatus: React.FC<FeeExemptionStatusProps> = ({ status, loading, error }) => {
  const content = useMemo(() => {
    if (loading) {
      return <p>Loading fee exemption status...</p>;
    }
    if (error) {
      return <p style={{ color: 'red' }}>Error: {error}</p>;
    }
    if (!status) {
      return <p>No fee exemption information available.</p>;
    }

    if (status.owesFees) {
      return <p style={{ color: 'red' }}>Patient owes fees.</p>;
    }

    return (
      <p style={{ color: 'green' }}>
        Patient is exempt from fees{status.exemptionReason ? `: ${status.exemptionReason.replace(/[<>"'`]/g, '')}` : '.'}
      </p>
    );
  }, [loading, error, status]);

  return <div aria-live="polite">{content}</div>;
};
