sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/routing/History",
  "sap/m/MessageBox"
], function (Controller, History, MessageBox) {
  "use strict";

  return Controller.extend("com.demo.controller.Detail", {

    onInit: function () {
      this.getOwnerComponent()
        .getRouter()
        .getRoute("detail")
        .attachPatternMatched(this._onRouteMatched, this);
    },

    _onRouteMatched: function (oEvent) {
  var sIndex = oEvent.getParameter("arguments").index;
  var oModel = this.getView().getModel();

  if (sIndex === "new") {
    // ✅ ADD MODE
    this._bIsNew = true;
    this._iIndex = null;

    this.byId("nameInput").setValue("");
    this.byId("priceInput").setValue("");
    this.byId("quantityInput").setValue("");
    this.byId("categorySelect").setSelectedKey(""); // default

  } else {
    // ✅ EDIT MODE
    this._bIsNew = false;
    this._iIndex = parseInt(sIndex, 10);

    var oProduct = oModel.getProperty("/products/" + this._iIndex);

    this.byId("nameInput").setValue(oProduct.name);
    this.byId("priceInput").setValue(oProduct.price);
    this.byId("quantityInput").setValue(oProduct.quantity);
    this.byId("categorySelect").setSelectedKey(oProduct.category);
  }
},

    onSave: function () {
  var oModel = this.getView().getModel();
  var aProducts = oModel.getProperty("/products");

  var sCategory = this.byId("categorySelect").getSelectedKey();

  if (!sCategory) {
    sap.m.MessageBox.error("Please select a category");
    return;
  }

  var oProductData = {
    name: this.byId("nameInput").getValue(),
    category: sCategory,
    price: parseInt(this.byId("priceInput").getValue(), 10),
    quantity: parseInt(this.byId("quantityInput").getValue(), 10)
  };

  if (this._bIsNew) {
    aProducts.push(oProductData);
  } else {
    oModel.setProperty("/products/" + this._iIndex, oProductData);
  }

  oModel.setProperty("/products", aProducts);
  this._goBack();
},

    onNavBack: function () {
      var that = this;

      MessageBox.confirm(
        "Discard changes?",
        {
          actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
          emphasizedAction: MessageBox.Action.CANCEL,

          onClose: function (oAction) {
            if (oAction === MessageBox.Action.OK) {

              // ✅ RESTORE SNAPSHOT FOR EDIT
              if (!that._bIsNew && that._oOriginalData) {
                that.getView().getModel().setProperty(
                  "/products/" + that._iIndex,
                  that._oOriginalData
                );
              }

              that._goBack();
            }
          }
        }
      );
    },

    _goBack: function () {
      var oHistory = History.getInstance();
      if (oHistory.getPreviousHash()) {
        window.history.go(-1);
      } else {
        this.getOwnerComponent().getRouter().navTo("main");
      }
    }

  });
});