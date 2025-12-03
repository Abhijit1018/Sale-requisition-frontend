sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"mypurchaseapp/test/integration/pages/PurchaseRequisitionsList",
	"mypurchaseapp/test/integration/pages/PurchaseRequisitionsObjectPage",
	"mypurchaseapp/test/integration/pages/PurchaseRequisitionItemsObjectPage"
], function (JourneyRunner, PurchaseRequisitionsList, PurchaseRequisitionsObjectPage, PurchaseRequisitionItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('mypurchaseapp') + '/test/flp.html#app-preview',
        pages: {
			onThePurchaseRequisitionsList: PurchaseRequisitionsList,
			onThePurchaseRequisitionsObjectPage: PurchaseRequisitionsObjectPage,
			onThePurchaseRequisitionItemsObjectPage: PurchaseRequisitionItemsObjectPage
        },
        async: true
    });

    return runner;
});

