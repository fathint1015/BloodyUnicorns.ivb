module {
  public type ContactId = Nat;

  public type ContactMessage = {
    id : ContactId;
    name : Text;
    brandCompany : Text;
    phone : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  public type ContactInput = {
    name : Text;
    brandCompany : Text;
    phone : Text;
    email : Text;
    message : Text;
  };
};
