import Types "../types/contact";
import List "mo:core/List";

module {
  public func submit(
    messages : List.List<Types.ContactMessage>,
    nextId : Nat,
    input : Types.ContactInput,
    timestamp : Int,
  ) : Types.ContactMessage {
    let msg : Types.ContactMessage = {
      id = nextId;
      name = input.name;
      brandCompany = input.brandCompany;
      phone = input.phone;
      email = input.email;
      message = input.message;
      timestamp = timestamp;
    };
    messages.add(msg);
    msg;
  };

  public func listAll(messages : List.List<Types.ContactMessage>) : [Types.ContactMessage] {
    messages.toArray();
  };
};
