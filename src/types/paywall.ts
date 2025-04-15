export type Package = {
    identifier: string;
    offeringIdentifier: string;
    packageType: string;
    presentedOfferingContext: Record<string, any>;
    product: Record<string, any>;
};

export type OfferingItem = {
    annual?: Record<string, any> | null;
    availablePackages: any[];
    identifier: string;
    metadata: Record<string, any>;
    monthly?: Package | null;
    serverDescription: string;
};

export type Offerings = {
    all: {
        [key: string]: OfferingItem;
    };
    current: {
        availablePackages: any[];
        identifier: string;
        metadata: Record<string, any>;
        monthly: Package | null;
        serverDescription: string;
    };
};
